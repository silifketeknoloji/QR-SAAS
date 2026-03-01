'use client';

import type { OrderData } from '@/hooks/use-orders';

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string }> = {
  PENDING: { label: 'Bekliyor', bg: 'bg-amber-100', text: 'text-amber-700' },
  PREPARING: { label: 'Hazirlaniyor', bg: 'bg-blue-100', text: 'text-blue-700' },
  READY: { label: 'Hazir', bg: 'bg-green-100', text: 'text-green-700' },
  SERVED: { label: 'Servis Edildi', bg: 'bg-gray-100', text: 'text-gray-600' },
  CANCELLED: { label: 'Iptal', bg: 'bg-red-100', text: 'text-red-700' },
};

interface OrderCardProps {
  order: OrderData;
  onUpdateStatus: (orderId: string, status: string) => void;
}

function getTimeSince(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Az once';
  if (mins < 60) return `${mins} dk`;
  return `${Math.floor(mins / 60)} sa ${mins % 60} dk`;
}

export function OrderCard({ order, onUpdateStatus }: OrderCardProps) {
  const status = STATUS_CONFIG[order.status] ?? { label: 'Bekliyor', bg: 'bg-amber-100', text: 'text-amber-700' };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">#{order.orderNumber}</span>
          {order.tableNumber && (
            <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
              Masa {order.tableNumber}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{getTimeSince(order.createdAt)}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.bg} ${status.text}`}>
            {status.label}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-1.5 mb-3">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-sm">
            <div className="flex-1">
              <span className="font-medium text-gray-700">{item.quantity}x </span>
              <span className="text-gray-800">{item.productName?.tr || item.productName?.en}</span>
              {item.variantName && (
                <span className="text-gray-400 ml-1">
                  ({item.variantName?.tr || item.variantName?.en})
                </span>
              )}
              {item.note && (
                <p className="text-xs text-amber-600 italic ml-4">Not: {item.note}</p>
              )}
            </div>
            <span className="text-sm font-medium text-gray-600">
              {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(
                Number(item.unitPrice) * item.quantity,
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Order note */}
      {order.note && (
        <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
          Siparis notu: {order.note}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <div>
          <span className="text-sm text-gray-500">{order.itemCount} urun</span>
          <span className="ml-2 text-base font-bold text-gray-900">
            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(
              Number(order.totalAmount),
            )}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {order.status === 'PENDING' && (
            <>
              <button
                onClick={() => onUpdateStatus(order.id, 'PREPARING')}
                className="rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 transition-colors"
              >
                Hazirlaniyor
              </button>
              <button
                onClick={() => onUpdateStatus(order.id, 'CANCELLED')}
                className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
              >
                Iptal
              </button>
            </>
          )}
          {order.status === 'PREPARING' && (
            <button
              onClick={() => onUpdateStatus(order.id, 'READY')}
              className="rounded-lg bg-green-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-600 transition-colors"
            >
              Hazir
            </button>
          )}
          {order.status === 'READY' && (
            <button
              onClick={() => onUpdateStatus(order.id, 'SERVED')}
              className="rounded-lg bg-gray-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 transition-colors"
            >
              Servis Edildi
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
