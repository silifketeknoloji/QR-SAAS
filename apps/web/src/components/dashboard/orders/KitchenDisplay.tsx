'use client';

import type { OrderData } from '@/hooks/use-orders';

const STATUS_CONFIG: { [key: string]: { label: string; bg: string; border: string } } = {
  PENDING: { label: 'BEKLIYOR', bg: 'bg-amber-50', border: 'border-amber-400' },
  PREPARING: { label: 'HAZIRLANIYOR', bg: 'bg-blue-50', border: 'border-blue-400' },
  READY: { label: 'HAZIR', bg: 'bg-green-50', border: 'border-green-400' },
};

interface KitchenDisplayProps {
  orders: OrderData[];
  onUpdateStatus: (orderId: string, status: string) => void;
}

function getTimeSince(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return '0dk';
  if (mins < 60) return `${mins}dk`;
  return `${Math.floor(mins / 60)}sa ${mins % 60}dk`;
}

export function KitchenDisplay({ orders, onUpdateStatus }: KitchenDisplayProps) {
  const activeOrders = orders.filter((o) => ['PENDING', 'PREPARING', 'READY'].includes(o.status));

  if (activeOrders.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400">
        <div className="text-center">
          <p className="text-2xl mb-2">🍳</p>
          <p className="text-lg font-medium">Aktif siparis yok</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {activeOrders.map((order) => {
        const status = STATUS_CONFIG[order.status] ?? { label: 'BEKLIYOR', bg: 'bg-amber-50', border: 'border-amber-400' };
        return (
          <div
            key={order.id}
            className={`rounded-2xl border-2 p-5 ${status.bg} ${status.border}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-2xl font-bold">#{order.orderNumber}</span>
                {order.tableNumber && (
                  <span className="ml-2 text-lg text-gray-600">Masa {order.tableNumber}</span>
                )}
              </div>
              <div className="text-right">
                <div className="text-sm font-bold">{status.label}</div>
                <div className="text-xs text-gray-500">{getTimeSince(order.createdAt)}</div>
              </div>
            </div>

            {/* Items - buyuk yazili */}
            <div className="space-y-2 mb-4">
              {order.items.map((item) => (
                <div key={item.id} className="text-base">
                  <span className="font-bold">{item.quantity}x</span>{' '}
                  <span>{item.productName?.tr || item.productName?.en}</span>
                  {item.variantName && (
                    <span className="text-gray-500 ml-1">
                      ({item.variantName?.tr || item.variantName?.en})
                    </span>
                  )}
                  {item.note && (
                    <p className="text-sm text-amber-600 font-medium ml-6">⚠ {item.note}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Action */}
            {order.status === 'PENDING' && (
              <button
                onClick={() => onUpdateStatus(order.id, 'PREPARING')}
                className="w-full rounded-xl bg-blue-500 py-3 text-center font-bold text-white text-lg hover:bg-blue-600 transition-colors"
              >
                Hazirla
              </button>
            )}
            {order.status === 'PREPARING' && (
              <button
                onClick={() => onUpdateStatus(order.id, 'READY')}
                className="w-full rounded-xl bg-green-500 py-3 text-center font-bold text-white text-lg hover:bg-green-600 transition-colors"
              >
                Hazir
              </button>
            )}
            {order.status === 'READY' && (
              <button
                onClick={() => onUpdateStatus(order.id, 'SERVED')}
                className="w-full rounded-xl bg-gray-700 py-3 text-center font-bold text-white text-lg hover:bg-gray-800 transition-colors"
              >
                Servis Edildi
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
