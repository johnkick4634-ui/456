import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Lock } from 'lucide-react';
import { useAppStore } from '../store';

export default function LockScreen() {
  const { t } = useTranslation();
  const [inputPin, setInputPin] = useState('');
  const [error, setError] = useState(false);
  const pin = useAppStore(state => state.pin);
  const setLocked = useAppStore(state => state.setLocked);

  const handleUnlock = () => {
    if (inputPin === pin) {
      setLocked(false);
      setError(false);
    } else {
      setError(true);
      setInputPin('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col items-center">
        <Lock className="w-16 h-16 text-blue-500 mb-6" />
        <h2 className="text-2xl font-bold mb-2">{t('lockApp')}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">{t('enterPin')}</p>
        
        <input
          type="password"
          maxLength={4}
          className="w-full text-center text-4xl tracking-[1em] p-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 font-mono"
          value={inputPin}
          onChange={(e) => {
            setInputPin(e.target.value.replace(/[^0-9]/g, ''));
            setError(false);
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
        />
        
        {error && <p className="text-red-500 mb-4 text-sm font-medium">{t('wrongPin')}</p>}
        
        <button
          onClick={handleUnlock}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors"
        >
          {t('unlock')}
        </button>
      </div>
    </div>
  );
}
