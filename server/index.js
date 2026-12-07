import { createServer } from 'node:http';
import { readFile, readFileSync, stat } from 'node:fs';
import { extname, join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const port = Number(process.env.PORT || 3000);
const translationRequests = new Map();
const languageNames = { en: 'English', fr: 'French', de: 'German', hi: 'Hindi', es: 'Spanish', ja: 'Japanese', ko: 'Korean', zh: 'Simplified Chinese' };

// Load local secrets without adding a dependency. Environment variables already
// supplied by the hosting platform take precedence over values in .env.
try {
  const envText = readFileSync(join(root, '.env'), 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
} catch { /* A deployment can provide environment variables directly. */ }

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

async function readJson(req, maxBytes = 15 * 1024 * 1024) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error('Image is too large. Use an image smaller than 10 MB.'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 }); }
}

async function translateUi(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for translations.' });
  if (!process.env.OPENAI_API_KEY) return sendJson(res, 503, { error: 'Add OPENAI_API_KEY to .env to translate the app.' });
  const clientAddress = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recentRequests = (translationRequests.get(clientAddress) || []).filter((time) => now - time < 60_000);
  if (recentRequests.length >= 24) return sendJson(res, 429, { error: 'Too many translation requests. Please wait a minute.' });
  recentRequests.push(now);
  translationRequests.set(clientAddress, recentRequests);

  let body;
  try { body = await readJson(req, 128 * 1024); }
  catch (error) { return sendJson(res, error.status || 400, { error: error.message }); }
  const { language, strings } = body || {};
  if (!languageNames[language] || !Array.isArray(strings) || strings.length < 1 || strings.length > 35 || strings.some((value) => typeof value !== 'string' || value.length > 10_000) || strings.join('').length > 30_000) {
    return sendJson(res, 400, { error: 'Invalid language translation request.' });
  }

  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-6.2-astra',
        input: `Translate each user-interface text string into ${languageNames[language]}. Preserve meaning, tone, punctuation, numbers, placeholders, product and brand names, and any markup-like literal characters. Return exactly one translated string for each input, in the same order. Do not add explanations. Input strings as JSON: ${JSON.stringify(strings)}`,
        text: {
          format: {
            type: 'json_schema',
            name: 'ui_translations',
            strict: true,
            schema: {
              type: 'object',
              properties: { translations: { type: 'array', items: { type: 'string' } } },
              required: ['translations'],
              additionalProperties: false
            }
          }
        }
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) return sendJson(res, upstream.status === 429 ? 429 : 502, { error: payload?.error?.message || `Translation failed (${upstream.status}).` });
    const outputText = (payload.output || []).flatMap((item) => item.content || []).find((part) => part.type === 'output_text')?.text;
    const translated = outputText ? JSON.parse(outputText) : null;
    if (!Array.isArray(translated?.translations) || translated.translations.length !== strings.length) return sendJson(res, 502, { error: 'Translation response was incomplete.' });
    return sendJson(res, 200, translated);
  } catch (error) {
    console.error('UI translation request failed:', error.name, error.message);
    const message = error.name === 'TimeoutError'
      ? 'Translation timed out.'
      : `Could not translate the interface: ${error.message || 'check the server API connection.'}`;
    return sendJson(res, 502, { error: message });
  }
}

const isProduction = process.env.NODE_ENV === 'production';
const vite = isProduction ? null : await createViteServer({
  root,
  configFile: false,
  plugins: [react()],
  server: { middlewareMode: true },
  appType: 'spa'
});

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/api/translate-ui') return translateUi(req, res);

  if (vite) return vite.middlewares(req, res, (error) => {
    if (error) sendJson(res, 500, { error: 'Development server failed.' });
    else if (!res.writableEnded) { res.writeHead(404); res.end('Not found'); }
  });

  let decodedPath;
  try { decodedPath = decodeURIComponent(url.pathname); }
  catch { res.writeHead(400); return res.end('Invalid path'); }
  let filePath = resolve(dist, `.${decodedPath === '/' ? '/index.html' : decodedPath}`);
  const pathFromDist = relative(dist, filePath);
  if (pathFromDist.startsWith('..') || isAbsolute(pathFromDist)) { res.writeHead(403); return res.end('Forbidden'); }
  try {
    if (!(await stat(filePath)).isFile()) filePath = join(dist, 'index.html');
  } catch { filePath = join(dist, 'index.html'); }
  readFile(filePath, (error, data) => {
    if (error) { res.writeHead(404); return res.end('Build output not found. Run npm run build.'); }
    const mime = ({ '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' })[extname(filePath)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': `${mime}; charset=utf-8` });
    res.end(data);
  });
});

server.on('error', async (error) => {
  if (error.code === 'EADDRINUSE') {
    console.log(`FoodLens is already running at http://localhost:${port}. Use that server or stop its terminal with Ctrl+C before restarting.`);
    await vite?.close();
    process.exitCode = 0;
    return;
  }
  console.error('FoodLens server failed to start:', error.message);
  await vite?.close();
  process.exitCode = 1;
});

server.listen(port, isProduction ? '0.0.0.0' : '127.0.0.1', () => console.log(`FoodLens server listening on http://localhost:${port}`));
