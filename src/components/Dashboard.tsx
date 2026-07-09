import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Settings, FileText, Lock, LogIn, LogOut, CheckSquare, Rss } from 'lucide-react';
import { useAppStore } from '../store';
import Widget from './Widget';
import SettingsModal from './SettingsModal';
import DocsModal from './DocsModal';
import AddAppModal from './AddAppModal';
import TasksModal from './TasksModal';
import RssModal from './RssModal';
import UpdatePrompt from './UpdatePrompt';
import { auth } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { useTaskNotifications } from '../hooks/useTaskNotifications';

export default function Dashboard() {
  const { t } = useTranslation();
  const apps = useAppStore(state => state.apps);
  const categories = useAppStore(state => state.categories);
  const pin = useAppStore(state => state.pin);
  const setLocked = useAppStore(state => state.setLocked);
  const user = useAppStore(state => state.user);
  
  useTaskNotifications();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showDocs, setShowDocs] = useState(false);
  const [showAddApp, setShowAddApp] = useState(false);
  const [showTasks, setShowTasks] = useState(false);
  const [showRss, setShowRss] = useState(false);

  const filteredApps = apps
    .filter((app, index, self) => index === self.findIndex((a) => a.id === app.id))
    .filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory ? app.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const handleAuth = async () => {
    if (user) {
      await signOut(auth);
    } else {
      const provider = new GoogleAuthProvider();
      try {
        await signInWithPopup(auth, provider);
      } catch (e) {
        console.error("Sign in failed", e);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">App Hub</h1>
          </div>
          
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('search')}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-700 rounded-full focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button onClick={() => setShowRss(true)} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title="RSS Feeds">
              <Rss className="w-5 h-5" />
            </button>
            <button onClick={() => setShowTasks(true)} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title="Tasks">
              <CheckSquare className="w-5 h-5" />
            </button>
            <button onClick={handleAuth} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title={user ? 'Sign Out' : 'Sign In'}>
              {user ? <LogOut className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
            </button>
            <button onClick={() => setShowDocs(true)} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title={t('documentation')}>
              <FileText className="w-5 h-5" />
            </button>
            <button onClick={() => setShowSettings(true)} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title={t('settings')}>
              <Settings className="w-5 h-5" />
            </button>
            {pin && (
              <button onClick={() => setLocked(true)} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors" title={t('lockApp')}>
                <Lock className="w-5 h-5" />
              </button>
            )}
            <button onClick={() => setShowAddApp(true)} className="hidden sm:flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors">
              <Plus className="w-4 h-4" />
              <span>{t('addApp')}</span>
            </button>
            <button onClick={() => setShowAddApp(true)} className="sm:hidden p-2 bg-blue-600 text-white rounded-full">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === null ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'}`}
          >
            {t('all')}
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category.id ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 auto-rows-[120px]">
          {filteredApps.map(app => (
            <Widget key={app.id} app={app} />
          ))}
          {filteredApps.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
              <div className="w-16 h-16 mb-4 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8" />
              </div>
              <p className="text-lg font-medium">No apps found</p>
            </div>
          )}
        </div>
      </main>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showDocs && <DocsModal onClose={() => setShowDocs(false)} />}
      {showAddApp && <AddAppModal onClose={() => setShowAddApp(false)} />}
      {showTasks && <TasksModal onClose={() => setShowTasks(false)} />}
      {showRss && <RssModal onClose={() => setShowRss(false)} />}
      <UpdatePrompt />
    </div>
  );
}
