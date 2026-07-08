import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, Edit2, Trash2, GripVertical, AlertTriangle, AlertCircle, ArrowUpCircle, Clock } from 'lucide-react';
import { TaskItem, TaskPriority } from '../store';

interface Props {
  task: TaskItem;
  categoryName?: string;
  editingId: string | null;
  editingTitle: string;
  onEditStart: (id: string, title: string) => void;
  onEditChange: (title: string) => void;
  onEditSave: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onDeleteRequest: (id: string) => void;
}

const getPriorityColor = (priority: TaskPriority) => {
  switch (priority) {
    case 'high': return 'text-red-500 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20';
    case 'medium': return 'text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/20';
    case 'low': return 'text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20';
  }
};

const getPriorityIcon = (priority: TaskPriority) => {
  switch (priority) {
    case 'high': return <AlertTriangle className="w-3.5 h-3.5" />;
    case 'medium': return <AlertCircle className="w-3.5 h-3.5" />;
    case 'low': return <ArrowUpCircle className="w-3.5 h-3.5" />;
  }
};

export const SortableTaskItem = React.memo(function SortableTaskItem({
  task,
  categoryName,
  editingId,
  editingTitle,
  onEditStart,
  onEditChange,
  onEditSave,
  onToggleComplete,
  onDeleteRequest
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 0,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-start sm:items-center space-x-3 p-4 rounded-xl border transition-all duration-300 ${
        task.completed 
          ? 'bg-gray-50/50 dark:bg-gray-800/30 border-transparent' 
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm'
      }`}
    >
      <div 
        {...attributes} 
        {...listeners} 
        className="mt-0.5 sm:mt-0 p-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-5 h-5" />
      </div>

      <button
        onClick={() => onToggleComplete(task.id)}
        className={`mt-0.5 sm:mt-0 w-6 h-6 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
          task.completed 
            ? 'bg-blue-500 border-blue-500 text-white scale-110' 
            : 'border-gray-300 dark:border-gray-500 text-transparent hover:border-blue-400 hover:scale-110'
        }`}
      >
        <Check className="w-4 h-4" />
      </button>

      <div className="flex-1 flex flex-col min-w-0">
        {editingId === task.id ? (
          <input
            type="text"
            autoFocus
            value={editingTitle}
            onChange={(e) => onEditChange(e.target.value)}
            onBlur={() => onEditSave(task.id)}
            onKeyDown={(e) => e.key === 'Enter' && onEditSave(task.id)}
            className="bg-gray-100 dark:bg-gray-900 border-transparent rounded px-2 py-1 outline-none text-gray-900 dark:text-gray-100 text-sm sm:text-base w-full"
          />
        ) : (
          <span 
            className={`relative w-fit text-sm sm:text-base text-gray-900 dark:text-gray-100 transition-all duration-300 before:content-[''] before:absolute before:inset-y-1/2 before:w-full before:h-[2px] before:bg-gray-500 dark:before:bg-gray-400 before:origin-left before:transition-transform before:duration-300 ${
              task.completed ? 'opacity-50 before:scale-x-100' : 'before:scale-x-0'
            }`}
          >
            {task.title}
          </span>
        )}
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] sm:text-xs font-medium border ${getPriorityColor(task.priority)} ${task.completed ? 'opacity-50 grayscale' : ''}`}>
            {getPriorityIcon(task.priority)}
            <span className="capitalize">{task.priority}</span>
          </span>
          {categoryName && (
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] sm:text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 ${task.completed ? 'opacity-50' : ''}`}>
              {categoryName}
            </span>
          )}
          {task.dueDate && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] sm:text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 ${task.completed ? 'opacity-50' : ''} ${task.dueDate < Date.now() && !task.completed ? 'text-red-600 dark:text-red-400 border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20' : ''}`}>
              <Clock className="w-3 h-3" />
              {new Date(task.dueDate).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editingId !== task.id && !task.completed && (
          <button
            onClick={() => onEditStart(task.id, task.title)}
            className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-500 transition-colors bg-gray-50 hover:bg-blue-50 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => onDeleteRequest(task.id)}
          className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 transition-colors bg-gray-50 hover:bg-red-50 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
})
