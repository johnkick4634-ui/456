import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppStore } from '../store';

export default function TaskStats() {
  const { tasks, taskCategories } = useAppStore();

  const data = taskCategories.map(category => {
    const categoryTasks = tasks.filter(t => t.categoryId === category.id);
    const completed = categoryTasks.filter(t => t.completed).length;
    const total = categoryTasks.length;
    
    return {
      name: category.name,
      Completed: completed,
      Pending: total - completed,
      Total: total
    };
  });

  if (tasks.length === 0) {
    return null;
  }

  return (
    <div className="w-full h-64 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mt-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Task Completion by Category</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
            itemStyle={{ color: '#f3f4f6' }}
          />
          <Legend />
          <Bar dataKey="Completed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Pending" fill="#9ca3af" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
