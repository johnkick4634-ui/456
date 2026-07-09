import { useTranslation } from 'react-i18next';
import { Heart, Globe } from 'lucide-react';

export function SettingsAndRoadmap() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
          <Globe className="w-5 h-5 text-indigo-500" />
          {t('language')}
        </h2>
        <div className="flex gap-2">
          {['de', 'en', 'tr'].map((lang) => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              className={`px-4 py-2 rounded-lg text-sm font-medium uppercase transition-colors ${
                i18n.language === lang 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">
          {t('roadmap')}
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 mb-6">
          {t('roadmap_desc')} {t('donate_message')}
        </p>
        <a 
          href="https://paypal.me/deniztatlici@outlook.de" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#0070ba] hover:bg-[#003087] text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
        >
          <Heart className="w-4 h-4" />
          {t('donate')}
        </a>
      </div>
    </div>
  );
}
