import React, { createContext, useState, useEffect, useContext } from 'react';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { DEMO_MODE, MOCK_STUDENT, MOCK_TUTOR } from '../config/demoMode';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demoRole, setDemoRole] = useState(null); // 'student' or 'tutor'

  useEffect(() => {
    if (DEMO_MODE) {
      // Demo mode: No Firebase, just set loading to false
      setLoading(false);
      return;
    }

    // Real Firebase mode - check if auth exists
    if (!auth) {
      console.warn('Firebase Auth not initialized');
      setLoading(false);
      return;
    }

    // Real Firebase mode
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Fetch user data from Firestore
        if (db) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
              const data = userDoc.data();
              setUserData(data);
              console.log('User data loaded from Firestore:', data);
            } else {
              console.log('User document does not exist yet in Firestore');
              // User is authenticated but profile not created yet
              // This happens during signup before role selection
              setUserData(null);
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
            setUserData(null);
          }
        } else {
          setUserData(null);
        }
      } else {
        setUser(null);
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Demo mode login
  const demoLogin = (email, password, role) => {
    if (DEMO_MODE) {
      // Accept any email/password in demo mode
      const mockUser = {
        uid: role === 'student' ? MOCK_STUDENT.uid : MOCK_TUTOR.uid,
        email: email || (role === 'student' ? MOCK_STUDENT.email : MOCK_TUTOR.email),
      };
      setUser(mockUser);
      setUserData(role === 'student' ? MOCK_STUDENT : MOCK_TUTOR);
      setDemoRole(role);
      return Promise.resolve();
    }
    return Promise.reject(new Error('Demo mode not enabled'));
  };

  // Demo mode signup
  const demoSignup = (name, email, password, role) => {
    if (DEMO_MODE) {
      const mockUser = {
        uid: `demo-${role}-${Date.now()}`,
        email: email,
      };
      const mockData = role === 'student' 
        ? { ...MOCK_STUDENT, name, email, uid: mockUser.uid }
        : { ...MOCK_TUTOR, name, email, uid: mockUser.uid };
      
      setUser(mockUser);
      setUserData(mockData);
      setDemoRole(role);
      return Promise.resolve();
    }
    return Promise.reject(new Error('Demo mode not enabled'));
  };

  const signOut = async () => {
    if (DEMO_MODE) {
      setUser(null);
      setUserData(null);
      setDemoRole(null);
      return;
    }

    if (!auth) {
      console.warn('Firebase Auth not initialized');
      setUser(null);
      setUserData(null);
      return;
    }

    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserData(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  // Function to refresh user data from Firestore
  const refreshUserData = async () => {
    if (DEMO_MODE) {
      return;
    }
    if (!auth || !db) {
      console.warn('Cannot refresh user data: Firebase not initialized');
      return;
    }
    const currentUser = auth.currentUser;
    if (!currentUser) {
      console.warn('Cannot refresh user data: No authenticated user');
      return;
    }
    try {
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);
        console.log('User data refreshed from Firestore:', data);
        return data;
      } else {
        console.log('User document does not exist in Firestore');
        setUserData(null);
        return null;
      }
    } catch (error) {
      console.error('Error refreshing user data:', error);
      return null;
    }
  };

  const value = {
    user,
    userData,
    loading,
    signOut,
    setUserData,
    demoLogin,
    demoSignup,
    refreshUserData,
    isDemoMode: DEMO_MODE,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

