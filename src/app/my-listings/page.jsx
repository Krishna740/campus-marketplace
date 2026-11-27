'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PlusCircle,
  Edit2,
  Trash2,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  CheckCheck,
  AlertCircle,
} from 'lucide-react';
import StatusBadge from '@/components/products/StatusBadge';
import ConditionBadge from '@/components/products/ConditionBadge';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import { useToast } from '@/components/ui/Toast';
import { formatINR } from '@/utils/currency';

export default function MyListingsPage() {
  const toast = useToast();
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchListings = async () => {
    setIsLoading(true);
    try {
      // The API uses the signed-in user's cookie to scope these listings.
      const res = await fetch('/api/products?mine=true&limit=50&sort=newest');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setListings(json.data);
      }
    } catch (err) {
      console.error('Failed to load listings', err);
      toast.error('Failed to fetch listings');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleStatusChange = async (productId, newStatus) => {
    try {
      const res = await fetch(`/api/products/${productId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error?.message || 'Failed to update status');
        return;
      }

      setListings((prev) =>
        prev.map((item) =>
          item._id === productId ? { ...item, status: newStatus } : item
        )
      );
      toast.success(`Listing status updated to ${newStatus}`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status');
    }
  };

  const confirmDelete = (product) => {
    setItemToDelete(product);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/products/${itemToDelete._id}`, {
        method: 'DELETE',
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error?.message || 'Failed to delete listing');
        return;
      }

      setListings((prev) => prev.filter((item) => item._id !== itemToDelete._id));
      toast.success('Listing and associated enquiries deleted');
      setDeleteModalOpen(false);
      setItemToDelete(null);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete listing');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredListings = listings.filter((item) => {
    const matchesTab = activeTab === 'All' || item.status === activeTab.toLowerCase();
    const matchesSearch =
      !searchFilter.trim() ||
      item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.category.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200/60 dark:border-slate-800 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Manage Listings
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Track, edit, switch availability, or remove your campus product listings.
          </p>
        </div>

        <Link
          href="/sell"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Listing</span>
        </Link>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-gray-100 dark:bg-slate-800/80 rounded-2xl self-start">
          {['All', 'Available', 'Reserved', 'Sold'].map((tab) => {
            const count =
              tab === 'All'
                ? listings.length
                : listings.filter((l) => l.status === tab.toLowerCase()).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  activeTab === tab
                    ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                    : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>{tab}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter by title..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
          />
          <Search className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Listings List / Table */}
      {isLoading ? (
        <ProductGridSkeleton count={6} />
      ) : filteredListings.length === 0 ? (
        <EmptyState
          title="No listings found"
          description={
            searchFilter
              ? `No items match "${searchFilter}". Try adjusting your search term.`
              : 'You have not created any listings under this filter.'
          }
          actionText="Create Listing"
          actionHref="/sell"
        />
      ) : (
        <div className="space-y-4">
          {filteredListings.map((item) => (
            <div
              key={item._id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all"
            >
              {/* Product Info with thumbnail */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-800 flex-shrink-0 border border-gray-100 dark:border-slate-800">
                  <img
                    src={
                      item.images?.[0] ||
                      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
                    }
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <StatusBadge status={item.status} />
                    <ConditionBadge condition={item.condition} />
                    <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">{item.category}</span>
                  </div>

                  <Link
                    href={`/products/${item._id}`}
                    className="font-bold text-gray-900 dark:text-white text-base hover:text-indigo-600 dark:hover:text-indigo-400 transition block truncate"
                  >
                    {item.title}
                  </Link>

                  <div className="mt-1 text-sm font-black text-gray-900 dark:text-white">
                    {item.listingType === 'free' ? (
                      <span className="text-emerald-600 dark:text-emerald-400">FREE</span>
                    ) : item.listingType === 'exchange' ? (
                      <span className="text-indigo-600 dark:text-indigo-400">Exchange</span>
                    ) : (
                      formatINR(item.price)
                    )}
                  </div>
                </div>
              </div>

              {/* Status Selector & Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-gray-100 dark:border-slate-800 justify-between md:justify-end">
                {/* Status Switcher Dropdown */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
                    Status:
                  </span>
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item._id, e.target.value)}
                    className="px-3 py-1.5 text-xs font-bold rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                  >
                    <option value="available" className="dark:bg-slate-900">Available</option>
                    <option value="reserved" className="dark:bg-slate-900">Reserved</option>
                    <option value="sold" className="dark:bg-slate-900">Sold</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/products/${item._id}`}
                    className="p-2 text-gray-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-xl transition"
                    title="View Public Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>

                  <Link
                    href={`/edit/${item._id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-700 dark:text-slate-200 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-750 rounded-xl transition"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => confirmDelete(item)}
                    className="p-2 text-gray-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={deleteModalOpen}
        title="Delete this listing?"
        message={`Are you sure you want to delete "${itemToDelete?.title}"? All associated inquiries will also be permanently deleted.`}
        confirmText="Delete Listing"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}
