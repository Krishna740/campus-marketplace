'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Tag,
  IndianRupee,
  Image as ImageIcon,
  User,
  Mail,
  Phone,
  Layers,
  Sparkles,
  Plus,
  Trash2,
  Check,
} from 'lucide-react';
import {
  ALLOWED_CATEGORIES,
  ALLOWED_CONDITIONS,
  ALLOWED_LISTING_TYPES,
  ALLOWED_PRODUCT_STATUSES,
} from '@/utils/validation';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/context/AuthContext';

const PRESET_SAMPLE_IMAGES = [
  { label: 'Textbook', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80' },
  { label: 'Calculator', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80' },
  { label: 'Desk Chair', url: 'https://images.unsplash.com/photo-1580481077194-0352ef25bc01?auto=format&fit=crop&w=800&q=80' },
  { label: 'Desk Lamp', url: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=800&q=80' },
  { label: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Backpack', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80' },
];

export default function ProductForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  const toast = useToast();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price !== undefined ? initialData.price : '',
    category: initialData?.category || 'Books',
    condition: initialData?.condition || 'Good',
    listingType: initialData?.listingType || 'sale',
    images: initialData?.images && initialData.images.length > 0 ? initialData.images : [''],
    sellerName: initialData?.sellerName || '',
    sellerEmail: initialData?.sellerEmail || '',
    sellerPhone: initialData?.sellerPhone || '',
    status: initialData?.status || 'available',
  });

  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prefill contact details from the signed-in account on new listings.
  useEffect(() => {
    if (!isEdit && user) {
      setFormData((prev) => ({
        ...prev,
        sellerName: prev.sellerName || user.name || '',
        sellerEmail: user.email || prev.sellerEmail,
      }));
    }
  }, [user, isEdit]);

  const handleAddImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ''] }));
  };

  const handleImageChange = (index, value) => {
    const updated = [...formData.images];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, images: updated }));
  };

  const handleRemoveImage = (index) => {
    const updated = formData.images.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      images: updated.length === 0 ? [''] : updated,
    }));
  };

  const handleQuickAddImage = (url) => {
    const emptyIndex = formData.images.findIndex((img) => !img || img.trim() === '');
    if (emptyIndex !== -1) {
      handleImageChange(emptyIndex, url);
    } else {
      setFormData((prev) => ({ ...prev, images: [...prev.images, url] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    // Client-side quick validations
    const validationErrors = [];
    if (!formData.title.trim()) validationErrors.push('Title is required');
    if (!formData.description.trim()) validationErrors.push('Description is required');
    if (!formData.sellerName.trim()) validationErrors.push('Seller name is required');
    if (!formData.sellerEmail.trim()) validationErrors.push('Seller email is required');

    let numericPrice = Number(formData.price);
    if (formData.listingType === 'free') {
      numericPrice = 0;
    } else if (isNaN(numericPrice) || numericPrice < 0) {
      validationErrors.push('Price must be a valid non-negative number');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    try {
      const filteredImages = formData.images
        .map((img) => img.trim())
        .filter((img) => img.length > 0);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        price: numericPrice,
        category: formData.category,
        condition: formData.condition,
        listingType: formData.listingType,
        images: filteredImages,
        sellerName: formData.sellerName.trim(),
        sellerEmail: formData.sellerEmail.trim(),
        sellerPhone: formData.sellerPhone.trim(),
        status: formData.status,
      };

      const endpoint = isEdit
        ? `/api/products/${initialData._id}`
        : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.details && Array.isArray(data.details)) {
          setErrors(data.details);
        } else {
          setErrors([data.error?.message || 'Failed to save product']);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsSubmitting(false);
        return;
      }

      toast.success(
        isEdit
          ? 'Product listing updated successfully!'
          : 'Product listed on Campus MarketPlace 2.O successfully!'
      );

      const targetId = isEdit ? initialData._id : data.data._id;
      router.push(`/products/${targetId}`);
      router.refresh();
    } catch (err) {
      console.error(err);
      setErrors(['Network error or server unavailable. Please try again.']);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Error banner */}
      {errors.length > 0 && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl text-rose-800 dark:text-rose-200 text-sm">
          <p className="font-bold mb-1">Please correct the following errors:</p>
          <ul className="list-disc list-inside space-y-0.5 text-xs">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Section 1: Item Basic Details */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-6 transition-colors">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-3">Item Information</h3>

        {/* Title */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
            Listing Title <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            maxLength={120}
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Organic Chemistry 8th Edition (Wade) with study guide"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
          />
          <div className="flex justify-between text-xs text-gray-400 dark:text-slate-500 mt-1">
            <span>Keep it concise and clear</span>
            <span>{formData.title.length}/120</span>
          </div>
        </div>

        {/* Category & Condition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition text-gray-800 dark:text-slate-200"
            >
              {ALLOWED_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="dark:bg-slate-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Condition <span className="text-rose-500">*</span>
            </label>
            <select
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition text-gray-800 dark:text-slate-200"
            >
              {ALLOWED_CONDITIONS.map((cond) => (
                <option key={cond} value={cond} className="dark:bg-slate-900">
                  {cond}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Listing Type & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Listing Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {ALLOWED_LISTING_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      listingType: type,
                      price: type === 'free' ? 0 : prev.price,
                    }));
                  }}
                  className={`py-2.5 rounded-xl text-xs font-bold capitalize transition border ${
                    formData.listingType === type
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-750'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Price (₹) <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="any"
                disabled={formData.listingType === 'free'}
                required={formData.listingType !== 'free'}
                value={formData.listingType === 'free' ? '0' : formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className="w-full pl-9 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition disabled:opacity-50"
              />
              <IndianRupee className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3.5" />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
            Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            required
            rows={4}
            maxLength={2000}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe the condition, highlights, why you are selling, included accessories, or pickup location on campus..."
            className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition resize-y"
          />
          <div className="flex justify-between text-xs text-gray-400 dark:text-slate-500 mt-1">
            <span>Provide details to help classmates understand what they&apos;re getting</span>
            <span>{formData.description.length}/2000</span>
          </div>
        </div>

        {/* Status (if editing) */}
        {isEdit && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Listing Status
            </label>
            <div className="grid grid-cols-3 gap-3">
              {ALLOWED_PRODUCT_STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFormData({ ...formData, status })}
                  className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition border ${
                    formData.status === status
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-750'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Product Images */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-6 transition-colors">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Photos & Images</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Enter publicly accessible image URLs or select sample campus photo presets
            </p>
          </div>
        </div>

        {/* Quick sample photo presets */}
        <div>
          <span className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Quick sample image presets:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESET_SAMPLE_IMAGES.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleQuickAddImage(preset.url)}
                className="px-3 py-1.5 text-xs bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl font-medium transition"
              >
                + {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Image URLs input list */}
        <div className="space-y-3">
          {formData.images.map((imgUrl, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="relative flex-1">
                <input
                  type="url"
                  value={imgUrl}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
                />
                <ImageIcon className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3" />
              </div>

              {formData.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="p-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition"
                  title="Remove image slot"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={handleAddImageField}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition py-1"
          >
            <Plus className="w-4 h-4" />
            Add another image URL
          </button>
        </div>

        {/* Previews */}
        {formData.images.some((img) => img && img.trim().length > 0) && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
              Preview
            </label>
            <div className="flex flex-wrap gap-3">
              {formData.images
                .filter((img) => img && img.trim().length > 0)
                .map((img, i) => (
                  <div
                    key={i}
                    className="w-20 h-20 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-800 shadow-xs"
                  >
                    <img
                      src={img}
                      alt={`Preview ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Section 3: Seller Contact Details */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-6 transition-colors">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-3">Seller Contact</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                required
                maxLength={100}
                value={formData.sellerName}
                onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                placeholder="e.g. Jordan Smith"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
              />
              <User className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Campus Email <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={formData.sellerEmail}
                onChange={(e) => setFormData({ ...formData, sellerEmail: e.target.value })}
                placeholder="name@campus.edu"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
              />
              <Mail className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 mb-2">
              Phone / WhatsApp <span className="text-gray-400 dark:text-slate-500 font-normal lowercase">(optional)</span>
            </label>
            <div className="relative">
              <input
                type="tel"
                value={formData.sellerPhone}
                onChange={(e) => setFormData({ ...formData, sellerPhone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-400 transition"
              />
              <Phone className="w-4 h-4 text-gray-400 dark:text-slate-500 absolute left-3 top-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="px-6 py-3 rounded-2xl text-sm font-semibold text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg hover:shadow-indigo-500/25 transition disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Check className="w-5 h-5" />
              <span>{isEdit ? 'Update Listing' : 'Publish Listing'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
