'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  PlusCircle,
  Layers,
  MessageSquare,
  ShoppingBag,
  ArrowRight,
  ExternalLink,
  Edit2,
} from 'lucide-react';
import DashboardStats from '@/components/dashboard/DashboardStats';
import StatusBadge from '@/components/products/StatusBadge';
import { useToast } from '@/components/ui/Toast';
import { formatINR } from '@/utils/currency';

export default function DashboardPage() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard');
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard metrics', err);
      toast.error('Failed to load dashboard metrics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200/60 dark:border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Campus Overview</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Seller Dashboard
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Summary metrics, listing performance, and received buyer inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post New Listing</span>
          </Link>
        </div>
      </div>

      {/* KPI Metrics */}
      <DashboardStats stats={data || {}} />

      {/* Quick Actions Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/sell"
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs hover:border-indigo-200 dark:hover:border-indigo-700/60 hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Post an Item</h4>
              <p className="text-xs text-gray-400 dark:text-slate-400">List books, gear, or appliances</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/my-listings"
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs hover:border-indigo-200 dark:hover:border-indigo-700/60 hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Manage Listings</h4>
              <p className="text-xs text-gray-400 dark:text-slate-400">Update status, prices, or edit</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/enquiries"
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xs hover:border-indigo-200 dark:hover:border-indigo-700/60 hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Buyer Inquiries</h4>
              <p className="text-xs text-gray-400 dark:text-slate-400">Review offers and questions</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Two Column Layout: Recent Listings & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Listings */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
            <h3 className="font-bold text-gray-900 dark:text-white text-base">Recent Listings</h3>
            <Link
              href="/my-listings"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!data?.recentListings || data.recentListings.length === 0 ? (
            <div className="py-8 text-center text-gray-400 dark:text-slate-500 text-sm">
              No listings posted yet.
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-slate-800">
              {data.recentListings.map((item) => (
                <div key={item._id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800 flex-shrink-0">
                      <img
                        src={
                          item.images?.[0] ||
                          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
                        }
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item._id}`}
                        className="font-semibold text-gray-900 dark:text-white text-sm hover:text-indigo-600 dark:hover:text-indigo-400 truncate block"
                      >
                        {item.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-gray-700 dark:text-slate-300">
                          {item.listingType === 'free' ? 'FREE' : formatINR(item.price)}
                        </span>
                        <StatusBadge status={item.status} className="scale-90" />
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/edit/${item._id}`}
                    className="p-2 text-gray-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition"
                    title="Edit listing"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
            <h3 className="font-bold text-gray-900 dark:text-white text-base">Recent Inquiries</h3>
            <Link
              href="/enquiries"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!data?.recentEnquiries || data.recentEnquiries.length === 0 ? (
            <div className="py-8 text-center text-gray-400 dark:text-slate-500 text-sm">
              No inquiries received yet.
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-slate-800">
              {data.recentEnquiries.map((enq) => (
                <div key={enq._id} className="py-3 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 dark:text-white text-sm truncate">
                        {enq.buyerName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          enq.status === 'accepted'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : enq.status === 'rejected'
                            ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                            : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-1 italic">
                      &ldquo;{enq.message}&rdquo;
                    </p>

                    <div className="text-[11px] text-gray-400 dark:text-slate-500">
                      Re: {enq.productId?.title || 'Item'}
                    </div>
                  </div>

                  <Link
                    href="/enquiries"
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap self-center"
                  >
                    Manage
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
