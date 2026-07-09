import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RSSReader } from './components/RSSReader';
import { SettingsAndRoadmap } from './components/SettingsAndRoadmap';
import { initStoreSync } from './store';
import { Rss } from 'lucide-react';

function App() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'rss' | 'settings'>('rss');

  useEffect(() => {
    initStoreSync();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Rss className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
              {t('app_title')}
            </h1>
          </div>
          <nav className="flex gap-4">
            <button 
              onClick={() => setActiveTab('rss')}
              className={`text-sm font-medium transition-colors ${activeTab === 'rss' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
            >
              Feed
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`text-sm font-medium transition-colors ${activeTab === 'settings' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
            >
              {t('settings')}
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'rss' ? <RSSReader /> : <SettingsAndRoadmap />}
      </main>
    </div>
  );
}

export default App;
