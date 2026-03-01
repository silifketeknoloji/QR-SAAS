'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setErrorMessage('Gecersiz dogrulama linki');
      return;
    }

    apiClient
      .post('/auth/verify-email', { token })
      .then(() => setStatus('success'))
      .catch((err) => {
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Dogrulama basarisiz');
      });
  }, [token]);

  if (status === 'loading') {
    return (
      <div className="rounded-xl bg-white p-8 shadow-lg text-center">
        <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-red-500" />
        <p className="text-sm text-gray-500">Email dogrulanıyor...</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl bg-white p-8 shadow-lg text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mb-2 text-xl font-bold text-gray-900">Email Dogrulandi</h1>
        <p className="mb-6 text-sm text-gray-500">
          Email adresiniz basariyla dogrulandi. Artik tum ozellikleri kullanabilirsiniz.
        </p>
        <Link
          href="/dashboard"
          className="inline-block rounded-lg bg-red-500 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-red-600"
        >
          Dashboard'a Git
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-8 shadow-lg text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
      </div>
      <h1 className="mb-2 text-xl font-bold text-gray-900">Dogrulama Basarisiz</h1>
      <p className="mb-6 text-sm text-gray-500">{errorMessage}</p>
      <Link href="/dashboard" className="text-sm font-medium text-red-500 hover:text-red-600">
        Dashboard'a don
      </Link>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="rounded-xl bg-white p-8 shadow-lg text-center"><div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-red-500" /></div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
