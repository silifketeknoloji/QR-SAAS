'use client';

import { useState } from 'react';
import { TemplateRenderer } from '@/components/public/templates';
import type { CategoryData, BusinessInfo, TemplateConfig, ProductData } from '@/components/public/templates';
import {
  CartProvider,
  useCart,
  CartFloatingButton,
  CartDrawer,
  VariantSelector,
  OrderConfirmation,
} from '@/components/public/cart';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface MenuWithCartProps {
  categories: CategoryData[];
  info: BusinessInfo;
  config: TemplateConfig | null;
  tableNumber?: string;
  slug: string;
  orderingEnabled: boolean;
}

function MenuContent({ categories, info, config, tableNumber, slug, orderingEnabled }: MenuWithCartProps) {
  const { items, sessionId, addItem, clearCart } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [variantProduct, setVariantProduct] = useState<ProductData | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  const primaryColor = config?.colors?.primary || '#E63946';

  const handleAddToCart = (product: ProductData) => {
    if (product.variants && product.variants.length > 0) {
      setVariantProduct(product);
    } else {
      addItem({
        productId: product.id,
        name: product.name?.tr || product.name?.en || '',
        price: product.price,
        quantity: 1,
        imageUrl: product.imageUrl,
      });
    }
  };

  const handleSubmitOrder = async () => {
    if (items.length === 0 || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/api/v1/public/${slug}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          tableNumber: tableNumber || undefined,
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId || undefined,
            quantity: i.quantity,
            note: i.note || undefined,
          })),
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || 'Siparis gonderilemedi');
        return;
      }

      const order = await res.json();
      clearCart();
      setCartOpen(false);
      setConfirmedOrder(order);
    } catch {
      alert('Baglanti hatasi. Lutfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <TemplateRenderer
        categories={categories}
        info={info}
        config={config}
        tableNumber={tableNumber}
        onAddToCart={orderingEnabled ? handleAddToCart : undefined}
        isOrderingEnabled={orderingEnabled}
      />

      {orderingEnabled && (
        <>
          <CartFloatingButton onClick={() => setCartOpen(true)} color={primaryColor} />

          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
            onSubmit={handleSubmitOrder}
            color={primaryColor}
            tableNumber={tableNumber}
          />

          {variantProduct && (
            <VariantSelector
              product={variantProduct}
              open={!!variantProduct}
              onClose={() => setVariantProduct(null)}
              color={primaryColor}
            />
          )}

          {confirmedOrder && (
            <OrderConfirmation
              order={confirmedOrder}
              slug={slug}
              sessionId={sessionId}
              onClose={() => setConfirmedOrder(null)}
              color={primaryColor}
            />
          )}
        </>
      )}
    </>
  );
}

export function MenuWithCart(props: MenuWithCartProps) {
  if (!props.orderingEnabled) {
    return (
      <TemplateRenderer
        categories={props.categories}
        info={props.info}
        config={props.config}
        tableNumber={props.tableNumber}
      />
    );
  }

  return (
    <CartProvider slug={props.slug}>
      <MenuContent {...props} />
    </CartProvider>
  );
}
