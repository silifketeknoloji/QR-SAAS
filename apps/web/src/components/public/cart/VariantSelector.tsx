'use client';

import { useState } from 'react';
import { useCart } from './cart-context';
import type { ProductData } from '../templates/types';

function getText(v?: { tr?: string; en?: string }) {
  return v?.tr || v?.en || '';
}

function formatPrice(p: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p);
}

interface VariantSelectorProps {
  product: ProductData;
  open: boolean;
  onClose: () => void;
  color?: string;
}

export function VariantSelector({ product, open, onClose, color = '#E63946' }: VariantSelectorProps) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [note, setNote] = useState('');

  if (!open) return null;

  const handleAdd = () => {
    const variant = product.variants?.find((v) => v.id === selectedVariant);
    const price = variant ? product.price + variant.priceModifier : product.price;

    addItem({
      productId: product.id,
      variantId: variant?.id,
      name: getText(product.name),
      variantName: variant ? getText(variant.name) : undefined,
      price,
      quantity: 1,
      note: note || undefined,
      imageUrl: product.imageUrl,
    });

    setSelectedVariant(null);
    setNote('');
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose} />

      {/* Bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl animate-in slide-in-from-bottom">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{getText(product.name)}</h3>
          <button onClick={onClose} className="rounded-full p-1 text-gray-400 hover:bg-gray-100">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="mb-3 text-sm text-gray-500">Secenekler</p>

        {/* Variant listesi */}
        <div className="space-y-2 mb-4">
          {/* Baz urun (varyantsiz) */}
          <button
            onClick={() => setSelectedVariant(null)}
            className={`w-full flex items-center justify-between rounded-lg border-2 p-3 text-left transition-colors ${
              selectedVariant === null ? 'border-current' : 'border-gray-200'
            }`}
            style={selectedVariant === null ? { borderColor: color, color } : {}}
          >
            <span className="font-medium text-gray-800">Standart</span>
            <span className="font-bold" style={{ color }}>{formatPrice(product.price)}</span>
          </button>

          {product.variants?.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedVariant(v.id)}
              className={`w-full flex items-center justify-between rounded-lg border-2 p-3 text-left transition-colors ${
                selectedVariant === v.id ? 'border-current' : 'border-gray-200'
              }`}
              style={selectedVariant === v.id ? { borderColor: color, color } : {}}
            >
              <span className="font-medium text-gray-800">{getText(v.name)}</span>
              <span className="font-bold" style={{ color }}>
                {formatPrice(product.price + v.priceModifier)}
              </span>
            </button>
          ))}
        </div>

        {/* Not */}
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Not ekle (ornek: sekersiz olsun)"
          className="w-full rounded-lg border border-gray-200 p-3 text-sm placeholder:text-gray-400 focus:border-gray-300 focus:outline-none"
          rows={2}
          maxLength={500}
        />

        {/* Ekle */}
        <button
          onClick={handleAdd}
          className="mt-4 w-full rounded-xl py-3 text-center font-bold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: color }}
        >
          Sepete Ekle
        </button>
      </div>
    </>
  );
}
