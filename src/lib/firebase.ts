import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "opportune-position-d8phd",
  appId: "1:744686939301:web:d9c67d184bb5fb176bf14c",
  apiKey: "AIzaSyDZDXRx95NuXnP1dXKmy7N6DxOsehXxukA",
  authDomain: "opportune-position-d8phd.firebaseapp.com",
  storageBucket: "opportune-position-d8phd.firebasestorage.app",
  messagingSenderId: "744686939301",
  measurementId: ""
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-c6c71062-326c-47d5-a32d-1d6bd2f06533");
export const auth = getAuth(app);
