'use client';

import { useState } from 'react';
import { useCart } from './cart-context';

function formatPrice(p: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p);
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  color?: string;
  tableNumber?: string;
}

export function CartDrawer({ open, onClose, onSubmit, color = '#E63946', tableNumber }: CartDrawerProps) {
  const { items, totalAmount, totalItems, updateQuantity, removeItem, clearCart } = useCart();
  const [orderNote, setOrderNote] = useState('');

  if (!open) return null;

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose} />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">Sepetim</h2>
            <p className="text-sm text-gray-500">
              {totalItems} urun{tableNumber ? ` - Masa ${tableNumber}` : ''}
            </p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-gray-400">
              <svg className="mb-3 h-12 w-12" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <p className="text-sm">Sepetiniz bos</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const key = item.variantId ? `${item.productId}:${item.variantId}` : item.productId;
                return (
                  <div key={key} className="flex items-start gap-3">
                    {/* Image */}
                    {item.imageUrl && (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-sm leading-tight">{item.name}</p>
                          {item.variantName && (
                            <p className="text-xs text-gray-500">{item.variantName}</p>
                          )}
                          {item.note && (
                            <p className="text-xs text-gray-400 italic mt-0.5">Not: {item.note}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.productId, item.variantId)}
                          className="shrink-0 text-gray-300 hover:text-red-500"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        {/* Quantity controls */}
                        <div className="flex items-center rounded-lg border border-gray-200">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                            className="px-2.5 py-1 text-gray-500 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <span className="min-w-[28px] text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                            className="px-2.5 py-1 text-gray-500 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-bold text-sm" style={{ color }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Siparis notu */}
              <div className="pt-2">
                <textarea
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Siparis notu ekle..."
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm placeholder:text-gray-400 focus:border-gray-300 focus:outline-none"
                  rows={2}
                />
              </div>

              {/* Sepeti temizle */}
              <button
                onClick={clearCart}
                className="w-full text-center text-sm text-red-500 hover:text-red-600"
              >
                Sepeti Temizle
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-medium text-gray-600">Toplam</span>
              <span className="text-xl font-bold" style={{ color }}>{formatPrice(totalAmount)}</span>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full rounded-xl py-3.5 text-center font-bold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: color }}
            >
              Siparis Ver
            </button>
          </div>
        )}
      </div>
    </>
  );
}
