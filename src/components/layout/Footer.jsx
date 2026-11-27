'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, Heart, Sparkles, BookOpen } from 'lucide-react';
import { ALLOWED_CATEGORIES } from '@/utils/validation';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 mt-20 pt-16 pb-12 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-100 dark:border-slate-800">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-base font-extrabold tracking-[-0.01em] text-slate-900 dark:text-white sm:text-lg">
                Campus MarketPlace 2.O
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">
              The verified student marketplace. Buy and sell textbooks, electronics, dorm furniture, and campus gear directly with peers.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-800/60">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Zero fees for students
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600 dark:text-slate-400">
              <li>
                <Link href="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Browse All Items
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Sell an Item
                </Link>
              </li>
              <li>
                <Link href="/my-listings" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Manage My Listings
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Saved Favorites
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Seller Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Popular Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600 dark:text-slate-400">
              {ALLOWED_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Safety Tips */}
          <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100/60 dark:border-indigo-900/50 space-y-3">
            <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Campus Safety Tips</span>
            </div>
            <ul className="text-xs text-indigo-950/80 dark:text-indigo-300/80 space-y-2 leading-relaxed">
              <li>• Meet during daylight hours in public places like student unions, dining halls, or library lobbies.</li>
              <li>• Inspect item condition thoroughly before completing payment.</li>
              <li>• Always keep all communication transparent and polite.</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and Theme Switch */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Campus MarketPlace 2.O — Built for university student communities.</p>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Theme:</span>
            <ThemeToggle showLabel={true} align="right" />
          </div>
        </div>
      </div>
    </footer>
  );
}
