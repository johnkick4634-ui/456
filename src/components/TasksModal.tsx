import React, { useState, useEffect, useCallback } from 'react';
import { X, Check, Trash2, Plus, Edit2, Search, AlertTriangle, AlertCircle, Circle, ArrowUpCircle, Mic, MicOff, BarChart2 } from 'lucide-react';
import { useAppStore, TaskItem, TaskPriority } from '../store';
import { SortableTaskItem } from './SortableTaskItem';
import TaskStats from './TaskStats';
import WeeklySummaryModal from './WeeklySummaryModal';
import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

export default function TasksModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { tasks, addTask, updateTask, removeTask, taskCategories, reorderTasks } = useAppStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('medium');
  const [newTaskCategoryId, setNewTaskCategoryId] = useState(taskCategories[0]?.id || '');
  const [newTaskDueDate, setNewTaskDueDate] = useState<string>('');
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false); const [showWeeklySummary, setShowWeeklySummary] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    let recognition: any = null;
    if (isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setNewTaskTitle(prev => prev ? `${prev} ${transcript}` : transcript);
          setIsListening(false);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
      } else {
        alert("Speech recognition is not supported in this browser.");
        setIsListening(false);
      }
    }
    return () => {
      if (recognition) recognition.stop();
    };
  }, [isListening]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex(t => t.id === active.id);
      const newIndex = tasks.findIndex(t => t.id === over.id);
      reorderTasks(oldIndex, newIndex);
    }
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    const newTask: TaskItem = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      completed: false,
      createdAt: Date.now(),
      priority: newTaskPriority,
      categoryId: newTaskCategoryId || undefined,
      dueDate: newTaskDueDate ? new Date(newTaskDueDate).getTime() : undefined
    };
    addTask(newTask);
    setNewTaskTitle('');
    setNewTaskDueDate('');
  };

  const handleEditSave = (id: string) => {
    if (!editingTitle.trim()) return;
    updateTask(id, { title: editingTitle.trim() });
    setEditingId(null);
  };

  const confirmDelete = () => {
    if (deletingId) {
      removeTask(deletingId);
      setDeletingId(null);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? task.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  // Note: when sorting by drag and drop, we might want to avoid re-sorting the filtered list
  // so the manual order is respected. However, we'll keep completed tasks at the bottom.
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed === b.completed) {
      return 0; // respect manual order
    }
    return a.completed ? 1 : -1;
  });

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden flex flex-col h-[85vh] relative">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{t('tasks')}</h2>
          <div className="flex items-center space-x-2">
            <button onClick={() => setShowWeeklySummary(true)} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
              <Calendar className="w-5 h-5" />
            </button>
            <button onClick={() => setShowStats(!showStats)} className={`p-2 rounded-lg transition-colors ${showStats ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}>
              <BarChart2 className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Search and Filters */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-900 dark:text-gray-100"
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${selectedCategory === null ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              {t('all')}
            </button>
            {taskCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category.id ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Add Task Form */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
          <form onSubmit={handleAddTask} className="flex flex-col gap-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder={t('whatNeedsToBeDone')}
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg pl-3 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100"
                />
                <button
                  type="button"
                  onClick={() => setIsListening(!isListening)}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md transition-colors ${isListening ? 'text-red-500 bg-red-50 dark:bg-red-500/10' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>
              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
                className="bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <select 
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">{t('lowPriority')}</option>
                <option value="medium">{t('mediumPriority')}</option>
                <option value="high">{t('highPriority')}</option>
              </select>
              {taskCategories.length > 0 && (
                <select 
                  value={newTaskCategoryId}
                  onChange={(e) => setNewTaskCategoryId(e.target.value)}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">{t('noCategory')}</option>
                  {taskCategories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              )}
              <input 
                type="datetime-local" 
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </form>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {showStats ? (
            <TaskStats />
          ) : sortedTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500">
              <Check className="w-12 h-12 mb-3 opacity-20" />
              <p>{t('noTasksFound')}</p>
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sortedTasks.map(t => t.id)}
                strategy={verticalListSortingStrategy}
              >
                {sortedTasks.map(task => (
                  <SortableTaskItem 
                    key={task.id}
                    task={task}
                    categoryName={taskCategories.find(c => c.id === task.categoryId)?.name}
                    editingId={editingId}
                    editingTitle={editingTitle}
                    onEditStart={(id, title) => { setEditingId(id); setEditingTitle(title); }}
                    onEditChange={setEditingTitle}
                    onEditSave={handleEditSave}
                    onToggleComplete={() => updateTask(task.id, { completed: !task.completed })}
                    onDeleteRequest={setDeletingId}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {deletingId && (
          <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-10 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-500 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t('deleteTask')}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                {t('deleteTaskConfirm')}
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setDeletingId(null)}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 font-medium rounded-lg transition-colors"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                >
                  {t('delete')}
                </button>
              </div>
            </div>
          </div>
        )}
        {showWeeklySummary && <WeeklySummaryModal onClose={() => setShowWeeklySummary(false)} />}
      </div>
    </div>
  );
}
