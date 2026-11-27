'use client';

import React from 'react';
import { Package, CheckCircle2, Clock, CheckCheck, MessageSquare } from 'lucide-react';

export default function DashboardStats({ stats = {} }) {
  const {
    totalListings = 0,
    available = 0,
    reserved = 0,
    sold = 0,
    pendingEnquiries = 0,
  } = stats;

  const cards = [
    {
      label: 'Total Listings',
      value: totalListings,
      icon: Package,
      color: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/50',
    },
    {
      label: 'Available',
      value: available,
      icon: CheckCircle2,
      color: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50',
    },
    {
      label: 'Reserved',
      value: reserved,
      icon: Clock,
      color: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/50',
    },
    {
      label: 'Sold',
      value: sold,
      icon: CheckCheck,
      color: 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    },
    {
      label: 'Pending Inquiries',
      value: pendingEnquiries,
      icon: MessageSquare,
      color: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/50',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="p-5 rounded-3xl border bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                {card.label}
              </span>
              <div className={`p-2.5 rounded-2xl border ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-black text-gray-900 dark:text-white">{card.value}</div>
          </div>
        );
      })}
    </div>
  );
}
