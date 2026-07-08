import React from 'react';
import * as Icons from 'lucide-react';
import { AppItem } from '../store';
import { Trash2 } from 'lucide-react';
import { useAppStore } from '../store';

export default React.memo(function Widget({ app }: { app: AppItem }) {
  const removeApp = useAppStore(state => state.removeApp);
  // @ts-ignore - dynamic icon loading
  const IconComponent = Icons[app.iconName] || Icons.HelpCircle;

  const sizeClasses = {
    '1x1': 'col-span-1 row-span-1 flex-col items-center justify-center p-4',
    '2x1': 'col-span-2 row-span-1 flex-row items-center p-6 space-x-4',
    '2x2': 'col-span-2 row-span-2 flex-col items-start p-6 justify-between'
  };

  return (
    <div className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 transition-all flex ${sizeClasses[app.size]}`}>
      <button 
        onClick={(e) => { e.preventDefault(); removeApp(app.id); }}
        className="absolute top-2 right-2 p-1.5 bg-red-100 text-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        <Trash2 className="w-4 h-4" />
      </button>
      
      <a href={app.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-0"></a>
      
      <div className={`flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 ${app.size === '1x1' ? 'w-12 h-12 mb-3' : 'w-14 h-14'}`}>
        <IconComponent className={app.size === '1x1' ? 'w-6 h-6' : 'w-7 h-7'} />
      </div>
      
      <div className={`${app.size === '1x1' ? 'text-center' : ''}`}>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">{app.name}</h3>
        {app.size === '2x2' && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 truncate w-full">{app.url}</p>}
      </div>
    </div>
  );
})
