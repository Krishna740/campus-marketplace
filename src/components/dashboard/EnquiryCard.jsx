'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, IndianRupee, Calendar, Check, X, Trash2, ArrowUpRight } from 'lucide-react';
import { formatINR } from '@/utils/currency';

export default function EnquiryCard({
  enquiry,
  onStatusUpdate,
  onDelete,
}) {
  if (!enquiry) return null;

  const {
    _id,
    productId,
    buyerName,
    buyerEmail,
    message,
    offerPrice,
    status = 'pending',
    createdAt,
  } = enquiry;

  const productTitle = productId?.title || 'Unknown item';
  const productPrice = productId?.price !== undefined ? formatINR(productId.price) : '';
  const productImage = productId?.images?.[0] || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const getStatusStyle = () => {
    switch (status) {
      case 'accepted':
        return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'rejected':
        return 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      default:
        return 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition">
      <div>
        {/* Top: Product preview & Enquiry status */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-800 flex-shrink-0 border border-gray-200 dark:border-slate-700">
              <img
                src={productImage}
                alt={productTitle}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>
            <div>
              {productId?._id ? (
                <Link
                  href={`/products/${productId._id}`}
                  className="font-bold text-gray-900 dark:text-white text-sm hover:text-indigo-600 dark:hover:text-indigo-400 line-clamp-1 inline-flex items-center gap-1 group"
                >
                  <span>{productTitle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
                </Link>
              ) : (
                <span className="font-bold text-gray-400 dark:text-slate-500 text-sm line-clamp-1">{productTitle}</span>
              )}
              {productPrice && (
                <div className="text-xs text-gray-500 dark:text-slate-400 font-medium">Listed at {productPrice}</div>
              )}
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusStyle()}`}
          >
            {status}
          </span>
        </div>

        {/* Middle: Buyer & Message */}
        <div className="py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 dark:text-slate-400 gap-2">
            <div className="font-semibold text-gray-900 dark:text-white text-sm">
              {buyerName}{' '}
              <a
                href={`mailto:${buyerEmail}?subject=Re: Campus MarketPlace 2.O enquiry for ${productTitle}`}
                className="text-indigo-600 dark:text-indigo-400 hover:underline font-normal text-xs ml-1"
              >
                ({buyerEmail})
              </a>
            </div>
            <div className="flex items-center gap-1 text-gray-400 dark:text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>
          </div>

          {offerPrice !== null && offerPrice !== undefined && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold border border-emerald-100 dark:border-emerald-800/60">
              <IndianRupee className="w-3.5 h-3.5" />
              <span>Buyer offered: {formatINR(offerPrice)}</span>
            </div>
          )}

          <div className="p-3.5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl text-gray-700 dark:text-slate-300 text-sm leading-relaxed border border-gray-100 dark:border-slate-800 italic">
            &ldquo;{message}&rdquo;
          </div>
        </div>
      </div>

      {/* Bottom: Actions */}
      <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <a
          href={`mailto:${buyerEmail}?subject=Re: Campus MarketPlace 2.O enquiry for ${productTitle}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition"
        >
          <Mail className="w-3.5 h-3.5" />
          Reply via Email
        </a>

        <div className="flex items-center gap-2">
          {status === 'pending' && (
            <>
              <button
                type="button"
                onClick={() => onStatusUpdate(_id, 'accepted')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition"
              >
                <Check className="w-3.5 h-3.5" />
                Accept
              </button>
              <button
                type="button"
                onClick={() => onStatusUpdate(_id, 'rejected')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-gray-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
              >
                <X className="w-3.5 h-3.5" />
                Reject
              </button>
            </>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(_id)}
              className="p-1.5 text-gray-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition"
              title="Delete enquiry"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
