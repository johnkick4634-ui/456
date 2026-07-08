import React from 'react';
import { useTranslation } from 'react-i18next';
import { X, BookOpen } from 'lucide-react';

export default function DocsModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 text-gray-900 dark:text-gray-100">
            <BookOpen className="w-5 h-5" />
            <h2 className="text-xl font-semibold">{t('documentation')}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[70vh] prose dark:prose-invert">
          <pre className="whitespace-pre-wrap font-sans text-gray-700 dark:text-gray-300">
            {t('docsText')}
          </pre>
        </div>
      </div>
    </div>
  );
}
