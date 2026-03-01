'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { useOrderSocket } from './use-order-socket';

export function useOrderBadge() {
  const [pendingCount, setPendingCount] = useState(0);

  const fetchCount = useCallback(async () => {
    try {
      const data = await apiClient.get<{ count: number }>('/orders/pending-count');
      setPendingCount(data.count);
    } catch {
      // Feature yoksa veya hata olursa 0 kal
    }
  }, []);

  useEffect(() => {
    fetchCount();
  }, [fetchCount]);

  useOrderSocket({
    onNewOrder: () => {
      setPendingCount((c) => c + 1);
    },
    onStatusChanged: () => {
      // Durum degisince yeniden say
      fetchCount();
    },
  });

  return pendingCount;
}
