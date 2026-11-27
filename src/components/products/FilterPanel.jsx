'use client';

import React from 'react';
import { Search, RotateCcw, Filter, X } from 'lucide-react';
import { ALLOWED_CATEGORIES, ALLOWED_CONDITIONS, ALLOWED_LISTING_TYPES } from '@/utils/validation';

export default function FilterPanel({
  filters,
  onChange,
  onReset,
  totalResults,
  isMobileOpen = false,
  setIsMobileOpen,
}) {
  const handleInputChange = (field, value) => {
    onChange({ ...filters, [field]: value, page: 1 });
  };

  const Content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="font-bold text-gray-900 dark:text-white text-base">Filters</h2>
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          type="button"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Search
        </label>
        <div className="relative">
          <input
            type="text"
            value={filters.search || ''}
            onChange={(e) => handleInputChange('search', e.target.value)}
            placeholder="Search titles, descriptions..."
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
          />
          <Search className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Category
        </label>
        <div className="space-y-1">
          {['All', ...ALLOWED_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleInputChange('category', cat)}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                (filters.category || 'All') === cat
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold shadow-xs'
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cat}</span>
              {(filters.category || 'All') === cat && (
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Listing Type */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Listing Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['All', ...ALLOWED_LISTING_TYPES].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleInputChange('listingType', type)}
              className={`px-3 py-2 rounded-xl text-xs font-medium capitalize text-center border transition ${
                (filters.listingType || 'All') === type
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm font-semibold'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Condition
        </label>
        <div className="space-y-1">
          {['All', ...ALLOWED_CONDITIONS].map((cond) => (
            <button
              key={cond}
              type="button"
              onClick={() => handleInputChange('condition', cond)}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-sm transition flex items-center justify-between ${
                (filters.condition || 'All') === cond
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cond}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Price Range (₹)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={filters.minPrice || ''}
            onChange={(e) => handleInputChange('minPrice', e.target.value)}
            placeholder="Min"
            className="w-1/2 px-3 py-2 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
          />
          <span className="text-gray-400 dark:text-slate-500 font-medium">-</span>
          <input
            type="number"
            min="0"
            value={filters.maxPrice || ''}
            onChange={(e) => handleInputChange('maxPrice', e.target.value)}
            placeholder="Max"
            className="w-1/2 px-3 py-2 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
          />
        </div>
      </div>

      {/* Item Status */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
          Availability
        </label>
        <select
          value={filters.status || 'All'}
          onChange={(e) => handleInputChange('status', e.target.value)}
          className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition text-gray-700 dark:text-slate-200"
        >
          <option value="All">All Statuses</option>
          <option value="available">Available only</option>
          <option value="reserved">Reserved</option>
          <option value="sold">Sold</option>
        </select>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 flex-shrink-0">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm sticky top-24 transition-colors">
          {Content}
        </div>
      </aside>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-slate-900 h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between border-l border-gray-100 dark:border-slate-800 transition-colors">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100 dark:border-slate-800">
                <span className="font-bold text-lg text-gray-900 dark:text-white">Filters</span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {Content}
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-slate-800 mt-6">
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-md hover:bg-indigo-700 transition"
              >
                Apply Filters {totalResults !== undefined ? `(${totalResults})` : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
