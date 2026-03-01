'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const STATUS_LABELS: Record<string, { label: string; color: string; icon: string }> = {
  PENDING: { label: 'Bekliyor', color: '#F59E0B', icon: '⏳' },
  PREPARING: { label: 'Hazirlaniyor', color: '#3B82F6', icon: '👨‍🍳' },
  READY: { label: 'Hazir', color: '#10B981', icon: '✅' },
  SERVED: { label: 'Servis Edildi', color: '#6B7280', icon: '🍽️' },
  CANCELLED: { label: 'Iptal Edildi', color: '#EF4444', icon: '❌' },
};

interface OrderData {
  id: string;
  orderNumber: number;
  status: string;
  totalAmount: string | number;
  itemCount: number;
  items: Array<{
    id: string;
    productName: { tr?: string; en?: string };
    variantName?: { tr?: string; en?: string } | null;
    quantity: number;
    unitPrice: string | number;
    note?: string | null;
  }>;
  createdAt: string;
}

interface OrderConfirmationProps {
  order: OrderData;
  slug: string;
  sessionId: string;
  onClose: () => void;
  color?: string;
}

export function OrderConfirmation({ order: initialOrder, slug, sessionId, onClose, color = '#E63946' }: OrderConfirmationProps) {
  const [order, setOrder] = useState<OrderData>(initialOrder);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const socket: Socket = io(`${apiUrl}/orders`, { transports: ['websocket'] });

    socket.emit('join-session', { tenantId: slug, sessionId });

    socket.on('order-status-changed', (updated: OrderData) => {
      if (updated.id === order.id) {
        setOrder(updated);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [order.id, slug, sessionId]);

  const statusInfo = STATUS_LABELS[order.status] ?? { label: 'Bekliyor', color: '#F59E0B', icon: '⏳' };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose} />
      <div className="fixed inset-x-4 top-1/2 z-50 max-w-md mx-auto -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl">
        {/* Baslik */}
        <div className="text-center mb-5">
          <div className="text-4xl mb-2">{statusInfo.icon}</div>
          <h2 className="text-xl font-bold">Siparis #{order.orderNumber}</h2>
          <div
            className="mt-2 inline-block rounded-full px-4 py-1 text-sm font-semibold text-white"
            style={{ backgroundColor: statusInfo.color }}
          >
            {statusInfo.label}
          </div>
        </div>

        {/* Urunler */}
        <div className="border-t pt-4 space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div className="flex-1">
                <span className="font-medium">{item.quantity}x </span>
                {item.productName?.tr || item.productName?.en}
                {item.variantName && (
                  <span className="text-gray-400 ml-1">({item.variantName?.tr || item.variantName?.en})</span>
                )}
                {item.note && <p className="text-xs text-gray-400 italic">{item.note}</p>}
              </div>
              <span className="font-medium" style={{ color }}>
                {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(
                  Number(item.unitPrice) * item.quantity,
                )}
              </span>
            </div>
          ))}
        </div>

        {/* Toplam */}
        <div className="mt-4 border-t pt-3 flex items-center justify-between">
          <span className="font-bold">Toplam</span>
          <span className="text-lg font-bold" style={{ color }}>
            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(
              Number(order.totalAmount),
            )}
          </span>
        </div>

        {/* Zaman */}
        <p className="mt-3 text-center text-xs text-gray-400">
          {new Date(order.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
        </p>

        {/* Kapat */}
        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl py-3 text-center font-semibold transition-colors"
          style={{ backgroundColor: color + '15', color }}
        >
          Menuye Don
        </button>
      </div>
    </>
  );
}
