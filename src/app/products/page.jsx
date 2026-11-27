'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import FilterPanel from '@/components/products/FilterPanel';
import ProductGrid from '@/components/products/ProductGrid';

const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  condition: 'All',
  listingType: 'All',
  status: 'All',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
  page: 1,
  limit: 12,
};

function CatalogueContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    condition: searchParams.get('condition') || 'All',
    listingType: searchParams.get('listingType') || 'All',
    status: searchParams.get('status') || 'All',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page') || '1', 10),
  }));

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 1 });
  const [isLoading, setIsLoading] = useState(true);

  // Sync state when URL params change (e.g. back/forward navigation)
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const urlSearch = searchParams.get('search');
    if (urlCategory !== null || urlSearch !== null) {
      setFilters((prev) => ({
        ...prev,
        category: urlCategory || prev.category,
        search: urlSearch !== null ? urlSearch : prev.search,
      }));
    }
  }, [searchParams]);

  // Fetch products whenever filters change
  useEffect(() => {
    let isCancelled = false;

    async function fetchProducts() {
      setIsLoading(true);
      try {
        const query = new URLSearchParams();
        if (filters.search) query.set('search', filters.search);
        if (filters.category && filters.category !== 'All') query.set('category', filters.category);
        if (filters.condition && filters.condition !== 'All') query.set('condition', filters.condition);
        if (filters.listingType && filters.listingType !== 'All') query.set('listingType', filters.listingType);
        if (filters.status && filters.status !== 'All') query.set('status', filters.status);
        if (filters.minPrice) query.set('minPrice', filters.minPrice);
        if (filters.maxPrice) query.set('maxPrice', filters.maxPrice);
        if (filters.sort) query.set('sort', filters.sort);
        query.set('page', String(filters.page || 1));
        query.set('limit', String(filters.limit || 12));

        const res = await fetch(`/api/products?${query.toString()}`);
        const json = await res.json();

        if (!isCancelled && json.success) {
          setProducts(json.data || []);
          if (json.pagination) {
            setPagination(json.pagination);
          }
        }
      } catch (err) {
        console.error('Failed to load catalogue', err);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isCancelled = true;
    };
  }, [filters]);

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    setFilters((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters =
    filters.search ||
    (filters.category && filters.category !== 'All') ||
    (filters.condition && filters.condition !== 'All') ||
    (filters.listingType && filters.listingType !== 'All') ||
    (filters.status && filters.status !== 'All') ||
    filters.minPrice ||
    filters.maxPrice;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Title & mobile filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-gray-200/60 dark:border-slate-800 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Campus Marketplace
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Showing {pagination.total} {pagination.total === 1 ? 'item' : 'items'} available from campus students
          </p>
        </div>

        {/* Sort and mobile filter button */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-gray-700 dark:text-slate-200 shadow-xs hover:bg-gray-50 dark:hover:bg-slate-800 transition"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            )}
          </button>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 px-3 py-2 rounded-xl text-sm shadow-xs transition">
            <ArrowUpDown className="w-4 h-4 text-gray-400 dark:text-slate-500" />
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
              className="bg-transparent font-medium text-gray-700 dark:text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="newest" className="dark:bg-slate-900">Newest First</option>
              <option value="price_asc" className="dark:bg-slate-900">Price: Low to High</option>
              <option value="price_desc" className="dark:bg-slate-900">Price: High to Low</option>
              <option value="oldest" className="dark:bg-slate-900">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mr-1">
            Active:
          </span>
          {filters.search && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold">
              Search: &ldquo;{filters.search}&rdquo;
              <button
                onClick={() => setFilters({ ...filters, search: '', page: 1 })}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.category && filters.category !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold">
              Category: {filters.category}
              <button
                onClick={() => setFilters({ ...filters, category: 'All', page: 1 })}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.condition && filters.condition !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold">
              Condition: {filters.condition}
              <button
                onClick={() => setFilters({ ...filters, condition: 'All', page: 1 })}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.listingType && filters.listingType !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold">
              Type: {filters.listingType}
              <button
                onClick={() => setFilters({ ...filters, listingType: 'All', page: 1 })}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.status && filters.status !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold">
              Status: {filters.status}
              <button
                onClick={() => setFilters({ ...filters, status: 'All', page: 1 })}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={handleResetFilters}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar Filters + Product Grid */}
      <div className="mt-8 flex gap-8">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          onReset={handleResetFilters}
          totalResults={pagination.total}
          isMobileOpen={isMobileFilterOpen}
          setIsMobileOpen={setIsMobileFilterOpen}
        />

        <div className="flex-1 space-y-8">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            emptyTitle="No matching listings"
            emptyDescription="Try clearing some filters or searching for different keywords."
            emptyActionText="Reset Filters"
            onEmptyAction={handleResetFilters}
          />

          {/* Pagination Controls */}
          {!isLoading && pagination.pages > 1 && (
            <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-slate-800">
              <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">
                Page {pagination.page} of {pagination.pages}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-850 disabled:opacity-40 transition shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                  .filter((p) => {
                    return (
                      p === 1 ||
                      p === pagination.pages ||
                      Math.abs(p - pagination.page) <= 1
                    );
                  })
                  .map((p, idx, arr) => (
                    <React.Fragment key={p}>
                      {idx > 0 && arr[idx - 1] !== p - 1 && (
                        <span className="px-1 text-gray-400 dark:text-slate-600 text-xs">...</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePageChange(p)}
                        className={`w-8 h-8 rounded-xl text-xs font-bold transition ${
                          pagination.page === p
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-850'
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  ))}

                <button
                  type="button"
                  disabled={pagination.page >= pagination.pages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-850 disabled:opacity-40 transition shadow-xs"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-12 text-center text-gray-400 dark:text-slate-500">Loading marketplace...</div>}>
      <CatalogueContent />
    </Suspense>
  );
}
