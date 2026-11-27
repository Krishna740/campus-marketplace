'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/components/ui/Toast';

export default function FavoritesPage() {
  const { favorites, isLoaded, removeFavorite } = useFavorites();
  const toast = useToast();
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;

    if (favorites.length === 0) {
      setFavoriteProducts([]);
      setIsLoading(false);
      return;
    }

    async function loadFavoriteItems() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/products?limit=50');
        const json = await res.json();

        if (json.success && Array.isArray(json.data)) {
          const matched = json.data.filter((item) => favorites.includes(item._id));
          setFavoriteProducts(matched);
        }
      } catch (err) {
        console.error('Failed to load favorite items', err);
        toast.error('Failed to load saved items');
      } finally {
        setIsLoading(false);
      }
    }

    loadFavoriteItems();
  }, [favorites, isLoaded]);

  const handleClearAll = () => {
    favorites.forEach((id) => removeFavorite(id));
    toast.info('All favorites cleared');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200/60 dark:border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-500 mb-1">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Saved Items</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            My Favorites
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Items you have bookmarked for easy reference and price tracking.
          </p>
        </div>

        {favoriteProducts.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Saved</span>
          </button>
        )}
      </div>

      {/* Grid or Empty */}
      {isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : favoriteProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites saved yet"
          description="Browse the campus marketplace and tap the heart icon on any listing to save it here."
          actionText="Explore Marketplace"
          actionHref="/products"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProducts.map((prod) => (
            <ProductCard key={prod._id} product={prod} />
          ))}
        </div>
      )}
    </div>
  );
}
