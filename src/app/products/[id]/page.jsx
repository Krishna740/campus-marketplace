'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronRight,
  Heart,
  Share2,
  Mail,
  Phone,
  User,
  ShieldCheck,
  Calendar,
  MessageSquare,
  ArrowLeft,
  Check,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import ImageGallery from '@/components/products/ImageGallery';
import ConditionBadge from '@/components/products/ConditionBadge';
import StatusBadge from '@/components/products/StatusBadge';
import EnquiryModal from '@/components/forms/EnquiryModal';
import ProductCard from '@/components/products/ProductCard';
import { DetailSkeleton } from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/components/ui/Toast';
import { formatINR } from '@/utils/currency';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const toast = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function loadProduct() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}`);
        const json = await res.json();

        if (!res.ok || !json.success) {
          setError(json.error?.message || 'Product not found');
          return;
        }

        setProduct(json.data);

        // Fetch related products in same category
        if (json.data?.category) {
          try {
            const relRes = await fetch(
              `/api/products?category=${encodeURIComponent(json.data.category)}&limit=4`
            );
            const relJson = await relRes.json();
            if (relJson.success && Array.isArray(relJson.data)) {
              setRelatedProducts(relJson.data.filter((p) => p._id !== id));
            }
          } catch (e) {
            console.error('Failed to load related products', e);
          }
        }
      } catch (err) {
        console.error(err);
        setError('Failed to connect to the server');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (isLoading) {
    return <DetailSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Listing Not Found"
          description={error || "The item you're looking for doesn't exist or may have been removed."}
          actionText="Back to Marketplace"
          actionHref="/products"
          icon={AlertTriangle}
        />
      </div>
    );
  }

  const favorited = isFavorite(product._id);

  const handleFavoriteToggle = () => {
    const isNowFav = toggleFavorite(product._id);
    if (isNowFav) {
      toast.success(`Saved "${product.title}" to favorites!`);
    } else {
      toast.info(`Removed "${product.title}" from favorites`);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Listing link copied to clipboard!');
    }
  };

  const formattedDate = product.createdAt
    ? new Date(product.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const formatPrice = () => {
    if (product.listingType === 'free') {
      return <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">FREE</span>;
    }
    if (product.listingType === 'exchange') {
      return <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">Exchange Item</span>;
    }
    return (
      <div className="flex items-baseline gap-1">
        <span className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
          {formatINR(product.price)}
        </span>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumbs & Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-slate-400 overflow-x-auto">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center gap-1">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
        <Link href="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
          Marketplace
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
        <span className="text-gray-900 dark:text-white font-semibold truncate max-w-[200px] sm:max-w-xs">
          {product.title}
        </span>
      </nav>

      {/* Main product view grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left column: Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <ImageGallery images={product.images} title={product.title} />
        </div>

        {/* Right column: Info & Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Status & tags */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={product.status} />
            <ConditionBadge condition={product.condition} />
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-200">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-snug">
            {product.title}
          </h1>

          {/* Price display */}
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 flex items-center justify-between transition-colors">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 block mb-1">
                Price
              </span>
              {formatPrice()}
            </div>
            {product.listingType !== 'sale' && (
              <span className="px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300">
                {product.listingType}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              disabled={product.status === 'sold'}
              className="flex-1 py-3.5 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 dark:disabled:bg-slate-800 text-white font-bold rounded-2xl shadow-lg hover:shadow-indigo-500/25 transition flex items-center justify-center gap-2 text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>
                {product.status === 'sold'
                  ? 'Item Sold'
                  : 'Contact Seller / Offer'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleFavoriteToggle}
              className={`p-3.5 rounded-2xl border transition shadow-xs ${
                favorited
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/60'
                  : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-850'
              }`}
              title={favorited ? 'Remove from favorites' : 'Save to favorites'}
            >
              <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-850 transition shadow-xs"
              title="Share listing"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wider">
              Description
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Seller Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-200/80 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
                Seller Information
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>Listed {formattedDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                {product.sellerName ? product.sellerName.charAt(0).toUpperCase() : 'S'}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-base">{product.sellerName}</h4>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Campus Verified Seller</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-slate-800 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                <a
                  href={`mailto:${product.sellerEmail}?subject=Campus MarketPlace 2.O: ${product.title}`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline truncate"
                >
                  {product.sellerEmail}
                </a>
              </div>

              {product.sellerPhone && (
                <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300">
                  <Phone className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                  <a
                    href={`tel:${product.sellerPhone}`}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
                  >
                    {product.sellerPhone}
                  </a>
                </div>
              )}
            </div>

            <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-2xl border border-indigo-100/50 dark:border-indigo-900/50 flex items-start gap-2 text-xs text-indigo-900 dark:text-indigo-200">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>Campus Safety: Arrange to meet in public campus zones like the library or dining hall.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-gray-200/60 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              More in {product.category}
            </h2>
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
            >
              Browse all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((rel) => (
              <ProductCard key={rel._id} product={rel} />
            ))}
          </div>
        </div>
      )}

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        product={product}
      />
    </div>
  );
}
