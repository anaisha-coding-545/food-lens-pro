import React from 'react';
import { Globe2, Languages, Settings2 } from 'lucide-react';
import { APP_LANGUAGES } from '../utils/uiTranslation';

const copy = {
  en: { title: 'Settings', subtitle: 'Choose how FoodLens appears and speaks to you.', language: 'App language', help: 'The interface and food reports will use your selected language. Translation requires the server-side OpenAI API key. Report playback uses a matching voice installed in your browser when available.', speech: 'Spoken reports', speechHelp: 'Use the Listen button on a food report to hear it in your selected language.' },
  fr: { title: 'Paramètres', subtitle: 'Choisissez la langue de FoodLens.', language: 'Langue de l’application', help: 'L’interface et les rapports alimentaires utiliseront la langue choisie. La traduction nécessite la clé API OpenAI configurée sur le serveur.', speech: 'Rapports audio', speechHelp: 'Utilisez le bouton Écouter sur un rapport pour l’entendre dans la langue choisie.' },
  de: { title: 'Einstellungen', subtitle: 'Wählen Sie die Sprache für FoodLens.', language: 'App-Sprache', help: 'Die Benutzeroberfläche und Lebensmittelberichte werden in der gewählten Sprache angezeigt. Die Übersetzung benötigt den serverseitigen OpenAI-API-Schlüssel.', speech: 'Berichte vorlesen', speechHelp: 'Über die Schaltfläche Vorlesen im Bericht können Sie ihn in der gewählten Sprache anhören.' },
  hi: { title: 'सेटिंग्स', subtitle: 'FoodLens के लिए अपनी भाषा चुनें।', language: 'ऐप की भाषा', help: 'ऐप और खाने की रिपोर्ट आपकी चुनी हुई भाषा में दिखाई जाएगी। अनुवाद के लिए सर्वर पर OpenAI API कुंजी आवश्यक है।', speech: 'रिपोर्ट सुनें', speechHelp: 'खाने की रिपोर्ट में सुनें बटन दबाकर उसे चुनी हुई भाषा में सुनें।' },
  es: { title: 'Configuración', subtitle: 'Elige el idioma de FoodLens.', language: 'Idioma de la aplicación', help: 'La interfaz y los informes de alimentos aparecerán en el idioma elegido. La traducción requiere la clave API de OpenAI configurada en el servidor.', speech: 'Informes hablados', speechHelp: 'Pulsa Escuchar en un informe para oírlo en el idioma seleccionado.' },
  ja: { title: '設定', subtitle: 'FoodLensで使用する言語を選択します。', language: 'アプリの言語', help: '画面と食品レポートは選択した言語で表示されます。翻訳にはサーバー側のOpenAI APIキーが必要です。', speech: 'レポートの読み上げ', speechHelp: '食品レポートの「読み上げ」ボタンで、選択した言語で聞くことができます。' },
  ko: { title: '설정', subtitle: 'FoodLens에서 사용할 언어를 선택하세요.', language: '앱 언어', help: '인터페이스와 식품 보고서가 선택한 언어로 표시됩니다. 번역에는 서버의 OpenAI API 키가 필요합니다.', speech: '보고서 음성 재생', speechHelp: '식품 보고서에서 듣기 버튼을 눌러 선택한 언어로 들을 수 있습니다.' },
  zh: { title: '设置', subtitle: '选择 FoodLens 的显示语言。', language: '应用语言', help: '界面和食品报告将使用所选语言。翻译需要在服务器端配置 OpenAI API 密钥。', speech: '报告语音', speechHelp: '点击食品报告中的“朗读”按钮，即可使用所选语言收听。' }
};

export default function SettingsPage({ language, onChangeLanguage, onSignup, profile }) {
  const text = copy[language] || copy.en;
  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm space-y-7">
        <header className="flex items-start gap-3">
          <div className="w-11 h-11 shrink-0 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center"><Settings2 className="w-5 h-5"/></div>
          <div><h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{text.title}</h1><p className="mt-1 text-sm text-stone-600">{text.subtitle}</p></div>
        </header>

        <section className="rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5 space-y-3">
          <label htmlFor="app-language" className="flex items-center gap-2 text-sm font-extrabold text-slate-900"><Globe2 className="w-4 h-4 text-brand-700"/>{text.language}</label>
          <div className="relative">
            <Languages className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500 pointer-events-none"/>
            <select id="app-language" data-no-translate value={language} onChange={(event) => onChangeLanguage(event.target.value)} className="w-full min-h-12 appearance-none rounded-xl border border-stone-300 bg-white pl-10 pr-4 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500">
              {APP_LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </div>
          <p className="text-xs leading-5 text-stone-600">{text.help}</p>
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
      </div>
    </main>
  );
}
