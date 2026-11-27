'use client';

import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';

export default function ImageGallery({ images = [], title = 'Product image' }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasError, setHasError] = useState({});

  const validImages = Array.isArray(images) && images.length > 0 ? images : [FALLBACK_IMAGE];
  const activeImage = hasError[selectedIndex] ? FALLBACK_IMAGE : validImages[selectedIndex] || FALLBACK_IMAGE;

  return (
    <div className="flex flex-col gap-4">
      {/* Main big display */}
      <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-gray-100 dark:bg-slate-800 border border-gray-100 dark:border-slate-800 shadow-sm">
        <img
          src={activeImage}
          alt={`${title} - view ${selectedIndex + 1}`}
          onError={() => setHasError((prev) => ({ ...prev, [selectedIndex]: true }))}
          className="w-full h-full object-cover object-center transition-all duration-300"
        />
        {validImages.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 dark:text-slate-500">
            <ImageIcon className="w-12 h-12 mb-2 stroke-1" />
            <span className="text-sm">No photo available</span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {validImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {validImages.map((img, idx) => {
            const isSelected = selectedIndex === idx;
            const imgSrc = hasError[idx] ? FALLBACK_IMAGE : img;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 bg-gray-100 dark:bg-slate-800 transition-all ${
                  isSelected
                    ? 'border-indigo-600 ring-2 ring-indigo-600/30 shadow-md scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={imgSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  onError={() => setHasError((prev) => ({ ...prev, [idx]: true }))}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
