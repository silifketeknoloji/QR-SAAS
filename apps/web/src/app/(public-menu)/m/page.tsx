'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

function QrScanContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get('qr');
  const tableNumber = searchParams.get('t');

  useEffect(() => {
    if (code) {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      fetch(`${apiUrl}/api/v1/track/${code}${tableNumber ? `?t=${tableNumber}` : ''}`, {
        method: 'GET',
        redirect: 'manual',
      }).catch(() => {});
    }
  }, [code, tableNumber]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />
        <p className="text-sm text-gray-500">Menu yukleniyor...</p>
      </div>
    </div>
  );
}

export default function QrScanPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />
            <p className="text-sm text-gray-500">Menu yukleniyor...</p>
          </div>
        </div>
      }
    >
      <QrScanContent />
    </Suspense>
  );
}
