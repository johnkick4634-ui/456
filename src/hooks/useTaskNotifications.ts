import { useEffect } from 'react';
import { useAppStore } from '../store';

export function useTaskNotifications() {
  const { tasks } = useAppStore();

  useEffect(() => {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      return;
    }

    // Request permission if not already granted or denied
    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }

    const checkDueDates = () => {
      if (Notification.permission !== 'granted') return;

      const now = Date.now();
      const warningWindow = 15 * 60 * 1000; // 15 minutes in milliseconds

      tasks.forEach((task) => {
        if (!task.completed && task.dueDate) {
          const timeUntilDue = task.dueDate - now;
          
          // Check if task is due within the next 15 minutes
          // and avoid repeatedly notifying by keeping track in sessionStorage or just checking a narrow window
          
          // Let's check if we've already notified for this task recently
          const notifiedKey = `notified_${task.id}`;
          const hasNotified = sessionStorage.getItem(notifiedKey);
          
          if (!hasNotified && timeUntilDue > 0 && timeUntilDue <= warningWindow) {
            new Notification(`Task Due Soon: ${task.title}`, {
              body: `This task is due in less than ${Math.ceil(timeUntilDue / 60000)} minutes.`,
              icon: '/vite.svg', // generic icon
            });
            sessionStorage.setItem(notifiedKey, 'true');
          }
        }
      });
    };

    // Check immediately, then every minute
    checkDueDates();
    const intervalId = setInterval(checkDueDates, 60 * 1000);

    return () => clearInterval(intervalId);
  }, [tasks]);
}
