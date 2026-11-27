'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  BookOpen,
  Laptop,
  Armchair,
  PenTool,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Recycle,
  BadgeIndianRupee,
  PlusCircle,
} from 'lucide-react';
import ProductGrid from '@/components/products/ProductGrid';

const CATEGORY_ITEMS = [
  { name: 'Books', icon: BookOpen, desc: 'Textbooks, novels & guides', color: 'from-blue-500/10 to-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
  { name: 'Electronics', icon: Laptop, desc: 'Calculators, laptops & tech', color: 'from-purple-500/10 to-violet-500/10 text-purple-600 dark:text-purple-400' },
  { name: 'Furniture', icon: Armchair, desc: 'Chairs, lamps & dorm gear', color: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400' },
  { name: 'Stationery', icon: PenTool, desc: 'Notebooks, pens & art kits', color: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400' },
  { name: 'Other', icon: Sparkles, desc: 'Bikes, apparel & accessories', color: 'from-rose-500/10 to-pink-500/10 text-rose-600 dark:text-rose-400' },
];

export default function HomePage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [recentProducts, setRecentProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadRecentProducts() {
      try {
        const res = await fetch('/api/products?limit=8&sort=newest');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setRecentProducts(json.data);
        }
      } catch (err) {
        console.error('Failed to load recent products', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadRecentProducts();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/products');
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-slate-50 dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-950 pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-indigo-50/50 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-indigo-100 dark:border-indigo-900/60 text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-6 animate-in fade-in duration-300">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>The Verified Marketplace for University Students</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-gray-900 dark:text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">
            Buy & Sell Campus Essentials with Classmates
          </h1>

          <p className="mt-5 text-base sm:text-xl text-gray-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Skip expensive retail markup. Find used textbooks, graphing calculators, dorm furniture, and tech from students right on your campus.
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-8 max-w-2xl mx-auto flex items-center bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl shadow-indigo-500/5 dark:shadow-none border border-indigo-100 dark:border-slate-800 transition-colors"
          >
            <div className="relative flex-1 flex items-center pl-3">
              <Search className="w-5 h-5 text-gray-400 dark:text-slate-500 mr-2 flex-shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search textbooks, calculators, furniture, bikes..."
                className="w-full py-2.5 text-sm sm:text-base text-gray-900 dark:text-white bg-transparent focus:outline-none placeholder-gray-400 dark:placeholder-slate-500"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition shadow-md hover:shadow-indigo-600/30 flex-shrink-0"
            >
              Search
            </button>
          </form>

          {/* Quick Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-850 shadow-xs transition"
            >
              <span>Explore All Listings</span>
              <ArrowRight className="w-4 h-4 text-gray-400 dark:text-slate-500" />
            </Link>
            <Link
              href="/sell"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 transition"
            >
              <PlusCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Post a Free Listing</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Explore by Category
            </h2>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              Find exactly what you need for this semester
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 inline-flex items-center gap-1 group"
          >
            <span>View all categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={`/products?category=${encodeURIComponent(item.name)}`}
                className="group p-5 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700/60 transition-all flex flex-col justify-between"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition text-base">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-slate-400 mt-1 line-clamp-1">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Fresh Campus Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Just Added</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Recent Campus Listings
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 inline-flex items-center gap-1 group"
          >
            <span>See more items</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <ProductGrid
          products={recentProducts}
          isLoading={isLoading}
          emptyTitle="No listings yet"
          emptyDescription="Be the first to list an item on Campus MarketPlace 2.O!"
          emptyActionText="Sell an Item"
          emptyActionHref="/sell"
        />
      </section>

      {/* Why Choose Campus MarketPlace 2.O? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-indigo-900/50">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Why Students Choose Campus MarketPlace 2.O
            </h2>
            <p className="mt-3 text-sm sm:text-base text-indigo-200">
              Designed specifically for college life, safe on-campus exchanges, and saving money.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                <BadgeIndianRupee className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Zero Fees & Big Savings</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                Save up to 70% compared to campus bookstores and retail prices. 100% free to list and connect.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Safe Campus Meetups</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                Trade directly with peers at familiar campus landmarks like libraries, student centers, and dining halls.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <Recycle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Sustainable Campus Circle</h3>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                Pass along textbooks, furniture, and appliances to junior students instead of throwing them away at move-out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Sell Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-950/40 dark:to-violet-950/40 rounded-3xl p-8 sm:p-12 border border-indigo-100 dark:border-indigo-900/50 flex flex-col md:flex-row items-center justify-between gap-8 transition-colors">
          <div className="max-w-xl space-y-3 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Have items you no longer need?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
              Clean out your dorm, recover some textbook costs, and help another student on campus. It takes under two minutes to publish a listing.
            </p>
          </div>
          <Link
            href="/sell"
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-base rounded-2xl shadow-lg hover:shadow-indigo-500/25 transition flex items-center gap-2 flex-shrink-0"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Start Selling Today</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
