'use client';

import { useCart } from './cart-context';

function formatPrice(p: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(p);
}

interface CartFloatingButtonProps {
  onClick: () => void;
  color?: string;
}

export function CartFloatingButton({ onClick, color = '#E63946' }: CartFloatingButtonProps) {
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between rounded-2xl px-5 py-4 text-white shadow-lg transition-transform active:scale-[0.98]"
      style={{ backgroundColor: color }}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
          {totalItems}
        </div>
        <span className="font-semibold">Sepeti Gor</span>
      </div>
      <span className="font-bold">{formatPrice(totalAmount)}</span>
    </button>
  );
}
