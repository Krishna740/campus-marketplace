'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  GraduationCap,
  ShoppingBag,
  PlusCircle,
  Heart,
  LayoutDashboard,
  Layers,
  MessageSquare,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/Toast';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();
  const { count: favoritesCount } = useFavorites();
  const { user, loading: authLoading, logout } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    toast.info('You have been signed out');
    router.push('/');
  };

  const navLinks = [
    { label: 'Browse', href: '/products', icon: ShoppingBag },
    { label: 'My Listings', href: '/my-listings', icon: Layers },
    { label: 'Inquiries', href: '/enquiries', icon: MessageSquare },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors duration-150 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 xl:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:gap-3"
          >
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-2xl">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="whitespace-nowrap text-[13px] font-extrabold leading-tight tracking-[-0.01em] text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 min-[360px]:text-[15px] sm:text-lg xl:text-xl">
                  Campus MarketPlace 2.O
                </span>
                <span className="hidden shrink-0 rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 sm:inline-block">
                  Uni
                </span>
              </div>
              <span className="hidden text-xs font-medium leading-tight text-slate-500 dark:text-slate-400 sm:block">
                Student Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 xl:px-4 ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions: Account, Theme Toggle, Favorites & Sell Button */}
          <div className="hidden items-center gap-2 xl:flex xl:gap-3">
            {!authLoading &&
              (user ? (
                <div className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl bg-gray-50 dark:bg-slate-800/70 border border-gray-100 dark:border-slate-800">
                  <span className="max-w-[110px] truncate text-sm font-semibold text-slate-700 dark:text-slate-200 xl:max-w-[140px]" title={user.email}>
                    {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    title="Sign out"
                    className="p-1.5 text-gray-400 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-600"
                  >
                    Sign up
                  </Link>
                </div>
              ))}

            <ThemeToggle showLabel={false} />

            <Link
              href="/favorites"
              className={`relative p-2.5 rounded-xl border transition ${
                isActive('/favorites')
                  ? 'border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                  : 'border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-rose-600 dark:hover:text-rose-400'
              }`}
              title="Saved Favorites"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {favoritesCount > 9 ? '9+' : favoritesCount}
                </span>
              )}
            </Link>

            <Link
              href="/sell"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-500/25 xl:px-5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell Item</span>
            </Link>
          </div>

          {/* Mobile Menu Button & Quick Actions */}
          <div className="flex items-center gap-1.5 xl:hidden">
            <ThemeToggle showLabel={false} className="hidden sm:inline-block" />

            <Link
              href="/favorites"
              className="relative rounded-xl p-2 text-slate-600 transition hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400"
              aria-label={`Saved favorites${favoritesCount ? ` (${favoritesCount})` : ''}`}
            >
              <Heart className="h-5 w-5" />
              {favoritesCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {favoritesCount > 9 ? '9+' : favoritesCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="space-y-2 border-t border-slate-200/80 bg-white px-3 pb-6 pt-3 dark:border-slate-800 dark:bg-slate-900 xl:hidden sm:px-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {/* Theme control stays in the header from sm upward */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 px-4 py-2.5 dark:border-slate-800 sm:hidden">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Appearance</span>
            <ThemeToggle showLabel={false} />
          </div>

          {!authLoading && (
            <div className="border-t border-slate-200/80 pt-2 dark:border-slate-800">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign out ({user.name})</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center px-4 py-3 rounded-2xl text-sm font-bold text-gray-700 dark:text-slate-200 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center px-4 py-3 rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          )}

          <div className="pt-2">
            <Link
              href="/sell"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Sell An Item</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
