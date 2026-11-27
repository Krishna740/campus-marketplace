'use client';

import React from 'react';

export default function StatusBadge({ status, className = '' }) {
  const getBadgeStyle = () => {
    switch (status) {
      case 'available':
        return 'bg-emerald-500 text-white';
      case 'reserved':
        return 'bg-amber-500 text-white';
      case 'sold':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatStatus = (s) => {
    if (!s) return 'Available';
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${getBadgeStyle()} ${className}`}
    >
      {formatStatus(status)}
    </span>
  );
}
