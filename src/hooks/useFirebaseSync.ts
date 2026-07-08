import { useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useAppStore } from '../store';

export function useFirebaseSync() {
  const { apps, categories, taskCategories, tasks, setApps, setCategories, setTaskCategories, setTasks, setUser } = useAppStore();

  useEffect(() => {
    let unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setUser({ uid: user.uid, email: user.email });
        // Load data on login
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.apps && data.apps.length > 0) setApps(data.apps);
            if (data.categories && data.categories.length > 0) setCategories(data.categories);
            if (data.taskCategories && data.taskCategories.length > 0) setTaskCategories(data.taskCategories);
            if (data.tasks && data.tasks.length > 0) setTasks(data.tasks);
          }
        } catch (e) {
          console.error("Firebase read error:", e);
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [setApps, setCategories, setTaskCategories, setTasks, setUser]);

  // Sync data whenever apps, categories, taskCategories or tasks change
  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const docRef = doc(db, 'users', user.uid);
      setDoc(docRef, { apps, categories, taskCategories, tasks }, { merge: true }).catch(console.error);
    }
  }, [apps, categories, taskCategories, tasks]);
}
