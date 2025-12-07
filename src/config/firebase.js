import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_MODE } from './demoMode';

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {

  apiKey: "AIzaSyAs0jkCO-4BZLvqbI-QAdxP7uXyLArcMFo",

  authDomain: "praneet-60296.firebaseapp.com",

  projectId: "praneet-60296",

  storageBucket: "praneet-60296.firebasestorage.app",

  messagingSenderId: "191525651312",

  appId: "1:191525651312:web:ecc18305d017c5aa3a45b5",

  measurementId: "G-F7V45E4MEQ"

};



// Initialize Firebase only if not in demo mode
let app, auth, db;

if (!DEMO_MODE) {
  try {
    // Check if app is already initialized
  try {
    app = initializeApp(firebaseConfig);
    } catch (appError) {
      // If app already exists, get it
      if (appError.code === 'app/already-initialized') {
        const apps = getApps();
        app = apps[0];
      } else {
        throw appError;
      }
    }
    
    // Initialize Auth with AsyncStorage persistence
    // Check if auth is already initialized to avoid "already-initialized" error
    try {
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage)
      });
    } catch (authError) {
      // If auth is already initialized, get the existing instance
      if (authError.code === 'auth/already-initialized') {
    auth = getAuth(app);
      } else {
        console.error('Firebase Auth initialization error:', authError);
        throw authError;
      }
    }
    
    db = getFirestore(app);
    console.log('Firebase initialized successfully');
  } catch (error) {
    console.error('Firebase initialization error:', error);
    // Create dummy objects to prevent crashes
    auth = null;
    db = null;
    app = null;
  }
} else {
  // Demo mode: Create dummy objects
  auth = null;
  db = null;
  app = null;
}

export { auth, db };
export default app;

