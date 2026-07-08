import React, { useEffect } from 'react';
import { useAppStore } from './store';
import LockScreen from './components/LockScreen';
import Dashboard from './components/Dashboard';
import './lib/i18n';
import { useFirebaseSync } from './hooks/useFirebaseSync';

export default function App() {
  const { isLocked, pin, theme } = useAppStore();
  useFirebaseSync();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  if (isLocked && pin) {
    return <LockScreen />;
  }

  return <Dashboard />;
}

