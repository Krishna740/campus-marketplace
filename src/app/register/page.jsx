import React, { Suspense } from 'react';
import AuthForm from '@/components/forms/AuthForm';

export const metadata = {
  title: 'Sign up — Campus MarketPlace 2.O',
};

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-20rem)] flex items-center justify-center px-4 py-12">
      <Suspense fallback={<div className="text-sm text-gray-400">Loading...</div>}>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  );
}
