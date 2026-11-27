'use client';

import React from 'react';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';

export default function ProductGrid({
  products = [],
  isLoading = false,
  emptyTitle = 'No products found',
  emptyDescription = 'Try adjusting your search filters or browse other campus categories.',
  emptyActionText,
  emptyActionHref,
  onEmptyAction,
}) {
  if (isLoading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionText={emptyActionText}
        actionHref={emptyActionHref}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
