import { useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useAppStore } from '../store';

export function useFirebaseSync() {
  const { apps, categories, setApps, setCategories, setUser } = useAppStore();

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
          }
        } catch (e) {
          console.error("Firebase read error:", e);
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [setApps, setCategories, setUser]);

  // Sync data whenever apps or categories change
  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const docRef = doc(db, 'users', user.uid);
      setDoc(docRef, { apps, categories }, { merge: true }).catch(console.error);
    }
  }, [apps, categories]);
}
