'use client';

import { useCart } from './cart-context';
import type { ProductData } from '../templates/types';

function getText(v?: { tr?: string; en?: string }) {
  return v?.tr || v?.en || '';
}

interface AddToCartButtonProps {
  product: ProductData;
  variant?: { id: string; name: { tr?: string; en?: string }; priceModifier: number };
  onNeedVariant?: () => void;
  color?: string;
}

export function AddToCartButton({ product, variant, onNeedVariant, color = '#E63946' }: AddToCartButtonProps) {
  const { addItem } = useCart();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    // Varyantlari olan urun — varyant secimi gerekiyor
    if (!variant && product.variants && product.variants.length > 0) {
      onNeedVariant?.();
      return;
    }

    const price = variant
      ? product.price + variant.priceModifier
      : product.price;

    addItem({
      productId: product.id,
      variantId: variant?.id,
      name: getText(product.name),
      variantName: variant ? getText(variant.name) : undefined,
      price,
      quantity: 1,
      imageUrl: product.imageUrl,
    });
  };

  if (!product.isAvailable) return null;

  return (
    <button
      onClick={handleClick}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-transform active:scale-90"
      style={{ backgroundColor: color }}
      aria-label={`${getText(product.name)} sepete ekle`}
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  );
}
