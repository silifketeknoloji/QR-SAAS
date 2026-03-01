'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export function QrTracker() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get('qr');
    const tableNumber = searchParams.get('t');

    if (code) {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      fetch(`${apiUrl}/track/${code}${tableNumber ? `?t=${tableNumber}` : ''}`, {
        method: 'GET',
        redirect: 'manual',
      }).catch(() => {});
    }
  }, [searchParams]);

  return null;
}
