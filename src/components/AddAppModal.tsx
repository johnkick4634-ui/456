import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { useAppStore, AppItem, WidgetSize } from '../store';
import * as Icons from 'lucide-react';

export default function AddAppModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { addApp, categories } = useAppStore();
  
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [iconName, setIconName] = useState('Compass');
  const [size, setSize] = useState<WidgetSize>('1x1');

  const handleSave = () => {
    if (!name || !url) return;
    
    const newApp: AppItem = {
      id: Date.now().toString(),
      name,
      url,
      categoryId,
      iconName,
      size,
      createdAt: Date.now()
    };
    
    addApp(newApp);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{t('addApp')}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('appName')}</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('url')}</label>
            <input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('category')}</label>
            <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100">
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('icon')}</label>
              <input type="text" value={iconName} onChange={e => setIconName(e.target.value)} placeholder="e.g. Mail, Github" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('size')}</label>
              <select value={size} onChange={e => setSize(e.target.value as WidgetSize)} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100">
                <option value="1x1">1x1 (Small)</option>
                <option value="2x1">2x1 (Wide)</option>
                <option value="2x2">2x2 (Large)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">{t('cancel')}</button>
          <button onClick={handleSave} className="px-4 py-2 font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">{t('save')}</button>
        </div>
      </div>
    </div>
  );
}
