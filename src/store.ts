import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type WidgetSize = '1x1' | '2x1' | '2x2';

export interface AppItem {
  id: string;
  name: string;
  url: string;
  categoryId: string;
  iconName: string;
  size: WidgetSize;
  createdAt: number;
}

export interface Category {
  id: string;
  name: string;
}

interface AppStore {
  apps: AppItem[];
  categories: Category[];
  pin: string | null;
  isLocked: boolean;
  theme: 'light' | 'dark';
  language: 'de' | 'en' | 'tr';
  user: { uid: string; email: string | null } | null;
  
  setApps: (apps: AppItem[]) => void;
  addApp: (app: AppItem) => void;
  updateApp: (id: string, updatedApp: Partial<AppItem>) => void;
  removeApp: (id: string) => void;
  
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  
  setPin: (pin: string | null) => void;
  setLocked: (locked: boolean) => void;
  
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (lang: 'de' | 'en' | 'tr') => void;
  
  setUser: (user: { uid: string; email: string | null } | null) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      apps: [],
      categories: [
        { id: '1', name: 'Productivity' },
        { id: '2', name: 'Social' },
        { id: '3', name: 'Entertainment' }
      ],
      pin: null,
      isLocked: false,
      theme: 'dark',
      language: 'de',
      user: null,
      
      setApps: (apps) => set({ apps }),
      addApp: (app) => set((state) => ({ apps: [...state.apps, app] })),
      updateApp: (id, updatedApp) => set((state) => ({
        apps: state.apps.map(a => a.id === id ? { ...a, ...updatedApp } : a)
      })),
      removeApp: (id) => set((state) => ({
        apps: state.apps.filter(a => a.id !== id)
      })),
      
      setCategories: (categories) => set({ categories }),
      addCategory: (category) => set((state) => ({ categories: [...state.categories, category] })),
      
      setPin: (pin) => set({ pin }),
      setLocked: (isLocked) => set({ isLocked }),
      
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      
      setUser: (user) => set({ user })
    }),
    {
      name: 'app-library-storage',
    }
  )
);
