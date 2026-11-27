'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'campus_marketplace_2o_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse favorites from localStorage', e);
    } finally {
      setIsLoaded(true);
    }

    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setFavorites(JSON.parse(e.newValue));
        } catch (err) {
          console.error(err);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const saveFavorites = useCallback((newFavs) => {
    setFavorites(newFavs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavs));
      // Dispatch custom event for same-tab updates
      window.dispatchEvent(new Event('campus_marketplace_2o_favorites_updated'));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, []);

  useEffect(() => {
    const handleCustomEvent = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (e) {
        console.error(e);
      }
    };

    window.addEventListener('campus_marketplace_2o_favorites_updated', handleCustomEvent);
    return () => window.removeEventListener('campus_marketplace_2o_favorites_updated', handleCustomEvent);
  }, []);

  const isFavorite = useCallback(
    (id) => {
      return favorites.includes(id);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    (id) => {
      if (!id) return;
      const exists = favorites.includes(id);
      const updated = exists ? favorites.filter((favId) => favId !== id) : [...favorites, id];
      saveFavorites(updated);
      return !exists;
    },
    [favorites, saveFavorites]
  );

  const removeFavorite = useCallback(
    (id) => {
      if (!id) return;
      const updated = favorites.filter((favId) => favId !== id);
      saveFavorites(updated);
    },
    [favorites, saveFavorites]
  );

  return {
    favorites,
    isLoaded,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    count: favorites.length,
  };
}
