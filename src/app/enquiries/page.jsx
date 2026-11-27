'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, ArrowLeft, Trash2, Filter } from 'lucide-react';
import EnquiryCard from '@/components/dashboard/EnquiryCard';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import { useToast } from '@/components/ui/Toast';

export default function EnquiriesPage() {
  const toast = useToast();
  const [enquiries, setEnquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [enquiryToDelete, setEnquiryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/enquiries?limit=50');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setEnquiries(json.data);
      }
    } catch (err) {
      console.error('Failed to load enquiries', err);
      toast.error('Failed to fetch enquiries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleStatusUpdate = async (enquiryId, newStatus) => {
    try {
      const res = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error?.message || 'Failed to update enquiry status');
        return;
      }

      setEnquiries((prev) =>
        prev.map((e) => (e._id === enquiryId ? { ...e, status: newStatus } : e))
      );
      toast.success(`Enquiry marked as ${newStatus}`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to update enquiry');
    }
  };

  const confirmDelete = (enquiryId) => {
    setEnquiryToDelete(enquiryId);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!enquiryToDelete) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/enquiries/${enquiryToDelete}`, {
        method: 'DELETE',
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error?.message || 'Failed to delete enquiry');
        return;
      }

      setEnquiries((prev) => prev.filter((e) => e._id !== enquiryToDelete));
      toast.success('Enquiry removed');
      setDeleteModalOpen(false);
      setEnquiryToDelete(null);
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete enquiry');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    if (activeTab === 'All') return true;
    return e.status === activeTab.toLowerCase();
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-200/60 dark:border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Buyer Messages</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Item Inquiries
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
            Review questions, offers, and contact requests submitted by interested students.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-gray-100 dark:bg-slate-800/80 rounded-2xl self-start">
        {['All', 'Pending', 'Accepted', 'Rejected'].map((tab) => {
          const count =
            tab === 'All'
              ? enquiries.length
              : enquiries.filter((e) => e.status === tab.toLowerCase()).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span>{tab}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : filteredEnquiries.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No inquiries found"
          description={
            activeTab === 'All'
              ? 'You have not received any inquiries for your listings yet.'
              : `No inquiries currently marked as "${activeTab}".`
          }
          actionText="View Marketplace"
          actionHref="/products"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEnquiries.map((enquiry) => (
            <EnquiryCard
              key={enquiry._id}
              enquiry={enquiry}
              onStatusUpdate={handleStatusUpdate}
              onDelete={confirmDelete}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={deleteModalOpen}
        title="Delete this inquiry?"
        message="Are you sure you want to delete this buyer inquiry message?"
        confirmText="Delete Inquiry"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}
