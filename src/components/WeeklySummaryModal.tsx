import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, CheckCircle2, TrendingUp, Target, X } from 'lucide-react';
import { useAppStore } from '../store';

export default function WeeklySummaryModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { tasks, taskCategories } = useAppStore();

  const { completedThisWeek, topCategories, focusAreas } = useMemo(() => {
    const now = Date.now();
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;

    const completed = tasks.filter(t => t.completed && t.createdAt >= oneWeekAgo);
    const incomplete = tasks.filter(t => !t.completed);

    // Top Categories
    const catCounts = completed.reduce((acc, t) => {
      if (t.categoryId) {
        acc[t.categoryId] = (acc[t.categoryId] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const topCatIds = Object.entries(catCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(entry => entry[0]);
      
    const topCats = topCatIds.map(id => taskCategories.find(c => c.id === id)?.name).filter(Boolean) as string[];

    // Focus Areas (categories of incomplete tasks with highest priority)
    const incompleteByPriority = incomplete.sort((a, b) => {
      const p = { high: 3, medium: 2, low: 1 };
      return p[b.priority] - p[a.priority];
    });
    
    const focusCatIds = [...new Set(incompleteByPriority.map(t => t.categoryId).filter(Boolean))].slice(0, 3) as string[];
    const focusCats = focusCatIds.map(id => taskCategories.find(c => c.id === id)?.name).filter(Boolean) as string[];

    return {
      completedThisWeek: completed,
      topCategories: topCats,
      focusAreas: focusCats.length > 0 ? focusCats : ["General"]
    };
  }, [tasks, taskCategories]);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-2xl shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{t('weeklySummary')}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/30">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium text-sm">{t('completedTasks')}</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{completedThisWeek.length}</p>
            </div>
            
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800/30">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium text-sm">{t('topCategories')}</span>
              </div>
              <p className="text-xl font-semibold text-gray-900 dark:text-white line-clamp-1">
                {topCategories.length > 0 ? topCategories[0] : '-'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              {t('focusAreas')}
            </h3>
            {focusAreas.length > 0 ? (
              <ul className="space-y-2">
                {focusAreas.map((area, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    {area}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">{t('noIncompleteTasks')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
