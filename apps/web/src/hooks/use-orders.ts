'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { useOrderSocket } from './use-order-socket';
import { useNotificationSound } from './use-notification-sound';

export interface OrderData {
  id: string;
  orderNumber: number;
  sessionId: string;
  tableNumber: string | null;
  status: string;
  note: string | null;
  totalAmount: string;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
  items: Array<{
    id: string;
    productId: string;
    variantId: string | null;
    productName: { tr?: string; en?: string };
    variantName: { tr?: string; en?: string } | null;
    unitPrice: string;
    quantity: number;
    note: string | null;
  }>;
}

export function useOrders(statusFilter?: string) {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const { play: playDing } = useNotificationSound();

  const fetchOrders = useCallback(async () => {
    try {
      const endpoint = statusFilter === 'active' ? '/orders/active' : '/orders';
      const params = statusFilter && statusFilter !== 'active' ? { status: statusFilter } : undefined;
      const data = await apiClient.get<OrderData[]>(endpoint, params ? { params } : undefined);
      setOrders(data);
    } catch {
      // Feature yoksa bos kal
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useOrderSocket({
    onNewOrder: (order: OrderData) => {
      setOrders((prev) => [order, ...prev]);
      playDing();
    },
    onStatusChanged: (updated: OrderData) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === updated.id ? updated : o)),
      );
    },
  });

  const updateStatus = useCallback(async (orderId: string, status: string) => {
    try {
      const updated = await apiClient.patch<OrderData>(`/orders/${orderId}/status`, { status });
      setOrders((prev) =>
        prev.map((o) => (o.id === updated.id ? updated : o)),
      );
    } catch (err: any) {
      alert(err.message || 'Durum guncellenemedi');
    }
  }, []);

  return { orders, loading, updateStatus, refetch: fetchOrders };
}
