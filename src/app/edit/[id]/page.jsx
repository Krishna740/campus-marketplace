'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Edit3, AlertCircle } from 'lucide-react';
import ProductForm from '@/components/forms/ProductForm';
import { DetailSkeleton } from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}`);
        const json = await res.json();

        if (!res.ok || !json.success) {
          setError(json.error?.message || 'Listing not found');
          return;
        }

        setProduct(json.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load listing for editing');
      } finally {
        setIsLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return <DetailSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Listing Not Found"
          description={error || "Could not find the listing you're trying to edit."}
          actionText="Back to My Listings"
          actionHref="/my-listings"
          icon={AlertCircle}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button & Page title */}
      <div>
        <Link
          href={`/products/${id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Details</span>
        </Link>
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Edit Listing
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Update pricing, photos, condition, description, or status for this item.
          </p>
        </div>
      </div>

      {/* Main Form */}
      <ProductForm initialData={product} isEdit={true} />
    </div>
  );
}
