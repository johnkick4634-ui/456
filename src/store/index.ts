import { create } from 'zustand';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Feed {
  id: string;
  url: string;
  name?: string;
}

interface AppState {
  feeds: Feed[];
  setFeeds: (feeds: Feed[]) => void;
  addFeed: (feed: Feed) => Promise<void>;
  removeFeed: (id: string) => Promise<void>;
}

function getDeviceId() {
  let id = localStorage.getItem('deviceId');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('deviceId', id);
  }
  return id;
}

export const useAppStore = create<AppState>((set, get) => ({
  feeds: [],
  setFeeds: (feeds) => set({ feeds }),
  addFeed: async (feed) => {
    const newFeeds = [...get().feeds, feed];
    set({ feeds: newFeeds });
    await setDoc(doc(db, 'sessions', getDeviceId()), { feeds: newFeeds }, { merge: true });
  },
  removeFeed: async (id) => {
    const newFeeds = get().feeds.filter(f => f.id !== id);
    set({ feeds: newFeeds });
    await setDoc(doc(db, 'sessions', getDeviceId()), { feeds: newFeeds }, { merge: true });
  }
}));

// Sync hook
export function initStoreSync() {
  const docRef = doc(db, 'sessions', getDeviceId());
  onSnapshot(
    docRef, 
    (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.feeds) {
          useAppStore.getState().setFeeds(data.feeds);
        }
      }
    },
    (error) => {
      console.warn("Firestore snapshot listener error:", error);
    }
  );
}
