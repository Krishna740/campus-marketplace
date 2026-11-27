'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Tag, User } from 'lucide-react';
import ConditionBadge from './ConditionBadge';
import StatusBadge from './StatusBadge';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/components/ui/Toast';
import { formatINR } from '@/utils/currency';

export default function ProductCard({ product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const toast = useToast();
  const [imageError, setImageError] = useState(false);

  if (!product) return null;

  const {
    _id,
    title,
    price,
    category,
    condition,
    listingType = 'sale',
    images = [],
    sellerName,
    status = 'available',
  } = product;

  const favorited = isFavorite(_id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isNowFav = toggleFavorite(_id);
    if (isNowFav) {
      toast.success(`Saved "${title}" to favorites!`);
    } else {
      toast.info(`Removed "${title}" from favorites`);
    }
  };

  const displayImage = !imageError && images && images.length > 0
    ? images[0]
    : 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';

  const formatPrice = () => {
    if (listingType === 'free') {
      return <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-lg">FREE</span>;
    }
    if (listingType === 'exchange') {
      return <span className="text-indigo-600 dark:text-indigo-400 font-extrabold text-lg">Exchange</span>;
    }
    return (
      <span className="text-gray-900 dark:text-white font-black text-xl">
        {formatINR(price)}
      </span>
    );
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-slate-950/50 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image container */}
      <Link href={`/products/${_id}`} className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
        <img
          src={displayImage}
          alt={title}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Status overlay badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <StatusBadge status={status} />
          {listingType !== 'sale' && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-violet-600 text-white shadow-sm">
              {listingType}
            </span>
          )}
        </div>

        {/* Favorite button */}
        <button
          onClick={handleFavoriteClick}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 shadow-sm ${
            favorited
              ? 'bg-rose-500 text-white hover:bg-rose-600 scale-110'
              : 'bg-white/80 dark:bg-slate-900/80 text-gray-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Condition tags */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center text-xs font-medium text-gray-500 dark:text-slate-400 gap-1 truncate">
              <Tag className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
              {category}
            </span>
            <ConditionBadge condition={condition} />
          </div>

          {/* Product Title */}
          <Link href={`/products/${_id}`} className="block group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            <h3 className="font-bold text-gray-900 dark:text-white text-base line-clamp-2 leading-snug" title={title}>
              {title}
            </h3>
          </Link>
        </div>

        {/* Price & Seller Info footer */}
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <div>{formatPrice()}</div>
          {sellerName && (
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 max-w-[120px] truncate" title={sellerName}>
              <User className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500 flex-shrink-0" />
              <span className="truncate">{sellerName}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
