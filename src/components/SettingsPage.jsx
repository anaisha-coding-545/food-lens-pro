import React, { useState } from 'react';
import { Check, Globe2, Languages, Settings2, ShieldAlert, Trash2 } from 'lucide-react';
import { APP_LANGUAGES, t } from '../utils/uiTranslation';
import { CANONICAL_ALLERGENS } from '../utils/openFoodFacts';

const copy = {
  en: { title: 'Settings', subtitle: 'Choose how FoodLens appears and speaks to you.', language: 'App language', help: 'The interface and food reports will use your selected language. Translation requires the server-side OpenAI API key. Report playback uses a matching voice installed in your browser when available.', speech: 'Spoken reports', speechHelp: 'Use the Listen button on a food report to hear it in your selected language.', allergies: 'My allergies', allergiesHelp: 'Select any allergens you want FoodLens to flag in red or yellow banners during every scan. Saved in this browser.', clearData: 'Clear all my data', clearHelp: 'Remove your profile, scan history, allergies, dietary goals, and cached translations from this browser.', cleared: 'All saved FoodLens data has been cleared.' },
  fr: { title: 'Paramètres', subtitle: 'Choisissez la langue de FoodLens.', language: 'Langue de l’application', help: 'L’interface et les rapports alimentaires utiliseront la langue choisie. La traduction nécessite la clé API OpenAI configurée sur le serveur.', speech: 'Rapports audio', speechHelp: 'Utilisez le bouton Écouter sur un rapport pour l’entendre dans la langue choisie.', allergies: 'Mes allergies', allergiesHelp: 'Sélectionnez les allergènes à signaler lors de chaque analyse.', clearData: 'Effacer toutes mes données', clearHelp: 'Supprime votre profil, votre historique, vos allergies et le cache de traduction.', cleared: 'Toutes les données FoodLens enregistrées ont été effacées.' },
  de: { title: 'Einstellungen', subtitle: 'Wählen Sie die Sprache für FoodLens.', language: 'App-Sprache', help: 'Die Benutzeroberfläche und Lebensmittelberichte werden in der gewählten Sprache angezeigt. Die Übersetzung benötigt den serverseitigen OpenAI-API-Schlüssel.', speech: 'Berichte vorlesen', speechHelp: 'Über die Schaltfläche Vorlesen im Bericht können Sie ihn in der gewählten Sprache anhören.', allergies: 'Meine Allergien', allergiesHelp: 'Wählen Sie Allergene aus, die bei jedem Scan hervorgehoben werden sollen.', clearData: 'Alle meine Daten löschen', clearHelp: 'Entfernt Profil, Verlauf, Allergien, Ernährungsziele und Übersetzungs-Cache.', cleared: 'Alle gespeicherten FoodLens-Daten wurden gelöscht.' },
  hi: { title: 'सेटिंग्स', subtitle: 'FoodLens के लिए अपनी भाषा चुनें।', language: 'ऐप की भाषा', help: 'ऐप और खाने की रिपोर्ट आपकी चुनी हुई भाषा में दिखाई जाएगी। अनुवाद के लिए सर्वर पर OpenAI API कुंजी आवश्यक है।', speech: 'रिपोर्ट सुनें', speechHelp: 'खाने की रिपोर्ट में सुनें बटन दबाकर उसे चुनी हुई भाषा में सुनें।', allergies: 'मेरी एलर्जी', allergiesHelp: 'हर स्कैन में चेतावनी के लिए अपनी एलर्जी चुनें। यह इस ब्राउज़र में सहेजी जाती है।', clearData: 'मेरा सारा डेटा मिटाएँ', clearHelp: 'इस ब्राउज़र से प्रोफ़ाइल, स्कैन इतिहास, एलर्जी और अनुवाद डेटा हटाएँ।', cleared: 'सभी सहेजा गया FoodLens डेटा हटा दिया गया है।' },
  es: { title: 'Configuración', subtitle: 'Elige el idioma de FoodLens.', language: 'Idioma de la aplicación', help: 'La interfaz y los informes de alimentos aparecerán en el idioma elegido. La traducción requiere la clave API de OpenAI configurada en el servidor.', speech: 'Informes hablados', speechHelp: 'Pulsa Escuchar en un informe para oírlo en el idioma seleccionado.', allergies: 'Mis alergias', allergiesHelp: 'Selecciona los alérgenos que deseas destacar en cada análisis.', clearData: 'Borrar todos mis datos', clearHelp: 'Elimina tu perfil, historial, alergias y caché de traducción.', cleared: 'Se han borrado todos los datos guardados de FoodLens.' },
  ja: { title: '設定', subtitle: 'FoodLensで使用する言語を選択します。', language: 'アプリの言語', help: '画面と食品レポートは選択した言語で表示されます。翻訳にはサーバー側のOpenAI APIキーが必要です。', speech: 'レポートの読み上げ', speechHelp: '食品レポートの「読み上げ」ボタンで、選択した言語で聞くことができます。', allergies: '私のアレルギー', allergiesHelp: 'スキャンごとに警告を表示するアレルゲンを選択してください。', clearData: 'すべてのデータを消去', clearHelp: 'プロフィール、履歴、アレルギー、翻訳キャッシュを削除します。', cleared: '保存されたFoodLensデータはすべて消去されました。' },
  ko: { title: '설정', subtitle: 'FoodLens에서 사용할 언어를 선택하세요.', language: '앱 언어', help: '인터페이스와 식품 보고서가 선택한 언어로 표시됩니다. 번역에는 서버의 OpenAI API 키가 필요합니다.', speech: '보고서 음성 재생', speechHelp: '식품 보고서에서 듣기 버튼을 눌러 선택한 언어로 들을 수 있습니다.', allergies: '내 알레르기', allergiesHelp: '분석 시 경고로 표시할 알레르기 유발 성분을 선택하세요.', clearData: '내 데이터 모두 삭제', clearHelp: '프로필, 스캔 기록, 알레르기 및 번역 캐시를 삭제합니다.', cleared: '저장된 모든 FoodLens 데이터가 삭제되었습니다.' },
  zh: { title: '设置', subtitle: '选择 FoodLens 的显示语言。', language: '应用语言', help: '界面和食品报告将使用所选语言。翻译需要在服务器端配置 OpenAI API 密钥。', speech: '报告语音', speechHelp: '点击食品报告中的“朗读”按钮，即可使用所选语言收听。', allergies: '我的过敏原', allergiesHelp: '选择每次扫描时需要重点警示的过敏原。', clearData: '清除我的所有数据', clearHelp: '从浏览器中删除个人资料、扫描历史、过敏原和翻译缓存。', cleared: '已清除所有保存的 FoodLens 数据。' }
};

export default function SettingsPage({
  language,
  onChangeLanguage,
  onSignup,
  profile,
  userAllergies = [],
  onToggleAllergy,
  onClearAllData
}) {
  const [dataCleared, setDataCleared] = useState(false);
  const text = copy[language] || copy.en;

  const handleClear = () => {
    onClearAllData?.();
    setDataCleared(true);
    setTimeout(() => setDataCleared(false), 3500);
  };

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm space-y-7">
        <header className="flex items-start gap-3">
          <div className="w-11 h-11 shrink-0 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center"><Settings2 className="w-5 h-5"/></div>
          <div><h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{text.title}</h1><p className="mt-1 text-sm text-stone-600">{text.subtitle}</p></div>
        </header>

        <section className="rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5 space-y-3">
          <label htmlFor="app-language" className="flex items-center gap-2 text-sm font-extrabold text-slate-900"><Globe2 className="w-4 h-4 text-brand-700"/>{t('settings.language', language)}</label>
          <div className="relative">
            <Languages className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500 pointer-events-none"/>
            <select id="app-language" data-no-translate value={language} onChange={(event) => onChangeLanguage(event.target.value)} className="w-full min-h-12 appearance-none rounded-xl border border-stone-300 bg-white pl-10 pr-4 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500">
              {APP_LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </div>
          <p className="text-xs leading-5 text-stone-600">{text.help}</p>
        </section>

        {/* My allergies multi-select */}
        <section className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{text.allergies}</span>
            </h2>
            {userAllergies.length > 0 && (
              <span data-no-translate className="rounded-full bg-rose-100 border border-rose-200 px-2.5 py-0.5 text-xs font-bold text-rose-800">
                {userAllergies.length}
              </span>
            )}
          </div>
          <p className="text-xs leading-5 text-stone-600">{text.allergiesHelp}</p>
          <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="My allergies">
            {CANONICAL_ALLERGENS.map((allergen) => {
              const selected = userAllergies.includes(allergen);
              return (
                <button
                  key={allergen}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggleAllergy?.(allergen)}
                  className={`inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border capitalize transition-all ${
                    selected
                      ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-rose-300 hover:bg-rose-50'
                  }`}
                >
                  <span>{allergen}</span>
                  {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4 sm:p-5">
          <h2 className="text-sm font-extrabold text-brand-950">{text.speech}</h2>
          <p className="mt-1 text-xs leading-5 text-brand-900">{text.speechHelp}</p>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-extrabold text-slate-900">{profile ? `Profile: ${profile.name}` : 'Save your scan history'}</h2>
          <p className="mt-1 text-xs leading-5 text-stone-600">{profile ? 'Your history is saved in this browser.' : 'Create a profile to save history on this device. Skipped scans stay only for this session.'}</p>
          {!profile && <button onClick={onSignup} className="mt-3 min-h-10 rounded-xl bg-brand-700 px-4 text-xs font-bold text-white hover:bg-brand-800">Sign up</button>}
        </section>

        {/* Clear all my data */}
        <section className="rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold text-slate-900">{text.clearData}</h2>
            <p className="text-xs leading-5 text-stone-600">{dataCleared ? text.cleared : text.clearHelp}</p>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-300 bg-white px-4 text-xs font-bold text-rose-700 hover:bg-rose-50 active:scale-95 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>{text.clearData}</span>
          </button>
        </section>
      </div>
    </main>
  );
}
