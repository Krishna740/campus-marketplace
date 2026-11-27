'use client';

import React from 'react';

export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm animate-pulse">
      <div className="aspect-[4/3] bg-gray-200 dark:bg-slate-800 w-full" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-1/4" />
          <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-1/5" />
        </div>
        <div className="h-5 bg-gray-200 dark:bg-slate-800 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-1/2" />
        <div className="pt-2 border-t border-gray-50 dark:border-slate-800 flex justify-between items-center">
          <div className="h-6 bg-gray-200 dark:bg-slate-800 rounded w-1/3" />
          <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-48 mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="aspect-[4/3] bg-gray-200 dark:bg-slate-800 rounded-3xl" />
        <div className="space-y-5">
          <div className="h-6 bg-gray-200 dark:bg-slate-800 rounded w-1/4" />
          <div className="h-8 bg-gray-200 dark:bg-slate-800 rounded w-3/4" />
          <div className="h-10 bg-gray-200 dark:bg-slate-800 rounded w-1/3" />
          <div className="h-24 bg-gray-200 dark:bg-slate-800 rounded w-full" />
          <div className="h-40 bg-gray-200 dark:bg-slate-800 rounded-2xl w-full" />
        </div>
      </div>
    </div>
  );
}
