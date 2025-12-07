import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_MODE } from '../config/demoMode';

const FavoritesContext = createContext({});

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [recentTutors, setRecentTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  const STORAGE_KEY = user ? `favorites_${user.uid}` : 'favorites_demo';
  const RECENT_KEY = user ? `recent_${user.uid}` : 'recent_demo';

  useEffect(() => {
    loadFavorites();
    loadRecentTutors();
  }, [user]);

  const loadFavorites = async () => {
    try {
      if (DEMO_MODE) {
        // In demo mode, use AsyncStorage
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } else {
        // In real mode, load from Firestore
        // For now, use AsyncStorage as fallback
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRecentTutors = async () => {
    try {
      const stored = await AsyncStorage.getItem(RECENT_KEY);
      if (stored) {
        setRecentTutors(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading recent tutors:', error);
    }
  };

  const saveFavorites = async (newFavorites) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const saveRecentTutors = async (newRecent) => {
    try {
      // Keep only last 10
      const limited = newRecent.slice(0, 10);
      await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(limited));
      setRecentTutors(limited);
    } catch (error) {
      console.error('Error saving recent tutors:', error);
    }
  };

  const addToFavorites = async (tutor) => {
    if (!favorites.find((f) => f.id === tutor.id)) {
      const newFavorites = [...favorites, tutor];
      await saveFavorites(newFavorites);
    }
  };

  const removeFromFavorites = async (tutorId) => {
    const newFavorites = favorites.filter((f) => f.id !== tutorId);
    await saveFavorites(newFavorites);
  };

  const toggleFavorite = async (tutor) => {
    if (isFavorite(tutor.id)) {
      await removeFromFavorites(tutor.id);
    } else {
      await addToFavorites(tutor);
    }
  };

  const isFavorite = (tutorId) => {
    return favorites.some((f) => f.id === tutorId);
  };

  const addToRecent = async (tutor) => {
    // Remove if already exists
    const filtered = recentTutors.filter((t) => t.id !== tutor.id);
    // Add to beginning
    const newRecent = [tutor, ...filtered];
    await saveRecentTutors(newRecent);
  };

  const clearRecent = async () => {
    await saveRecentTutors([]);
  };

  const clearFavorites = async () => {
    await saveFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        recentTutors,
        loading,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        isFavorite,
        addToRecent,
        clearRecent,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

