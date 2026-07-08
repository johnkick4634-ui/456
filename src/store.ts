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

export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  priority: TaskPriority;
  categoryId?: string;
  dueDate?: number;
}

interface AppStore {
  apps: AppItem[];
  categories: Category[];
  taskCategories: Category[];
  tasks: TaskItem[];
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

  setTaskCategories: (categories: Category[]) => void;
  addTaskCategory: (category: Category) => void;

  setTasks: (tasks: TaskItem[]) => void;
  addTask: (task: TaskItem) => void;
  updateTask: (id: string, updatedTask: Partial<TaskItem>) => void;
  removeTask: (id: string) => void;
  reorderTasks: (oldIndex: number, newIndex: number) => void;
  
  setPin: (pin: string | null) => void;
  setLocked: (locked: boolean) => void;
  
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (lang: 'de' | 'en' | 'tr') => void;
  
  setUser: (user: { uid: string; email: string | null } | null) => void; clearAllData: () => void;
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
      taskCategories: [
        { id: 't1', name: 'Work' },
        { id: 't2', name: 'Personal' }
      ],
      tasks: [],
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
      
      setTaskCategories: (categories) => set({ taskCategories: categories }),
      addTaskCategory: (category) => set((state) => ({ taskCategories: [...state.taskCategories, category] })),

      setTasks: (tasks) => set({ tasks }),
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      updateTask: (id, updatedTask) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updatedTask } : t)
      })),
      removeTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),
      reorderTasks: (oldIndex, newIndex) => set((state) => {
        const newTasks = [...state.tasks];
        const [moved] = newTasks.splice(oldIndex, 1);
        newTasks.splice(newIndex, 0, moved);
        return { tasks: newTasks };
      }),

      setPin: (pin) => set({ pin }),
      setLocked: (isLocked) => set({ isLocked }),
      
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      
      setUser: (user) => set({ user }), clearAllData: () => set({ apps: [], categories: [{ id: "1", name: "Productivity" }, { id: "2", name: "Social" }, { id: "3", name: "Entertainment" }], taskCategories: [{ id: "t1", name: "Work" }, { id: "t2", name: "Personal" }], tasks: [], pin: null, isLocked: false, theme: "dark", language: "de" })
    }),
    {
      name: 'app-library-storage',
    }
  )
);
