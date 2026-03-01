'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TemplateProps } from './types';
import { formatPrice, getText, getDayName } from './utils';

export function ModernTemplate({ categories, info, config, tableNumber, onAddToCart, isOrderingEnabled }: TemplateProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || '');
  const { colors, footer } = config;

  const activeCat = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: 'var(--font-poppins)',
      }}
    >
      {/* Gradient Header */}
      <header
        className="px-4 pb-6 pt-8"
        style={{
          background: `linear-gradient(135deg, ${colors.headerBackground} 0%, ${colors.primary} 100%)`,
          color: colors.headerText,
        }}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-4">
          {config.header.showLogo && info.logoUrl && (
            <Image
              src={info.logoUrl}
              alt={info.businessName}
              width={56}
              height={56}
              className="rounded-2xl object-cover shadow-lg"
              priority
            />
          )}
          <div>
            <h1 className="text-2xl font-bold">{info.businessName}</h1>
            {config.header.showDescription && info.description && (
              <p className="mt-0.5 text-sm opacity-80">{info.description}</p>
            )}
          </div>
        </div>
        {tableNumber && (
          <div className="mx-auto mt-4 max-w-2xl">
            <span className="inline-block rounded-lg bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
              Masa {tableNumber}
            </span>
          </div>
        )}
      </header>

      {/* Pill-shaped category tabs */}
      {categories.length > 1 && (
        <nav className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur-sm" aria-label="Kategoriler">
          <div className="mx-auto max-w-2xl overflow-x-auto px-4 py-3">
            <div className="flex gap-2">
              {categories.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all"
                    style={{
                      backgroundColor: isActive ? colors.primary : 'transparent',
                      color: isActive ? '#FFFFFF' : colors.text,
                      border: isActive ? 'none' : `1.5px solid ${colors.primary}40`,
                    }}
                  >
                    {getText(cat.name)}
                    {config.categories.showCounts && (
                      <span className="ml-1.5 opacity-70">({cat.products.length})</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Menu Content - big product cards */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        {activeCat && (
          <section aria-label={getText(activeCat.name)}>
            {activeCat.description && (
              <p className="mb-4 text-sm" style={{ color: colors.textSecondary }}>
                {getText(activeCat.description)}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {activeCat.products.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg"
                  style={{ backgroundColor: colors.surface }}
                >
                  {/* Product image - 4:3, full width */}
                  {config.products.showImages && product.imageUrl && (
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={product.imageUrl}
                        alt={getText(product.name)}
                        fill
                        className="object-cover"
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      {/* Featured ribbon */}
                      {product.isFeatured && config.products.showBadges && (
                        <div
                          className="absolute left-0 top-3 rounded-r-full px-3 py-1 text-xs font-bold text-white shadow"
                          style={{ backgroundColor: colors.primary }}
                        >
                          Ozel
                        </div>
                      )}
                    </div>
                  )}

                  {/* Content below image */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold leading-tight">
                        {!product.imageUrl && product.isFeatured && config.products.showBadges && (
                          <span
                            className="mr-1.5 inline-block rounded-full px-2 py-0.5 text-xs text-white"
                            style={{ backgroundColor: colors.primary }}
                          >
                            Ozel
                          </span>
                        )}
                        {getText(product.name)}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="rounded-lg px-2.5 py-1 text-sm font-bold text-white"
                          style={{ backgroundColor: colors.primary }}
                        >
                          {formatPrice(product.price)}
                        </span>
                        {isOrderingEnabled && onAddToCart && product.isAvailable && (
                          <button
                            onClick={() => onAddToCart(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-sm transition-transform active:scale-90"
                            style={{ backgroundColor: colors.accent || colors.primary }}
                            aria-label={`${getText(product.name)} sepete ekle`}
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>

                    {config.products.showDescription && product.description && (
                      <p className="mt-1.5 text-sm leading-snug" style={{ color: colors.textSecondary }}>
                        {getText(product.description)}
                      </p>
                    )}

                    {/* Variants */}
                    {product.variants && product.variants.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {product.variants.map((v) => (
                          <span
                            key={v.id}
                            className="rounded-lg border px-2 py-0.5 text-xs"
                            style={{ borderColor: colors.primary + '30', color: colors.textSecondary }}
                          >
                            {getText(v.name)} {v.priceModifier > 0 && `+${formatPrice(v.priceModifier)}`}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Allergens */}
                    {product.allergens && product.allergens.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {product.allergens.map((a) => (
                          <span
                            key={a}
                            className="rounded-md px-1.5 py-0.5 text-xs"
                            style={{ backgroundColor: colors.primary + '15', color: colors.primary }}
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Video Link */}
                    {product.videoUrl && (
                      <a
                        href={product.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
                        style={{ backgroundColor: colors.primary + '15', color: colors.primary }}
                      >
                        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        Video Izle
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer
        className="mt-4 px-4 py-8"
        style={{
          background: `linear-gradient(135deg, ${colors.headerBackground} 0%, ${colors.primary} 100%)`,
          color: colors.headerText,
        }}
      >
        <div className="mx-auto max-w-2xl">
          {/* Operating Hours */}
          {footer.showOperatingHours && info.operatingHours && info.operatingHours.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-center text-sm font-bold uppercase tracking-wider opacity-80">
                Calisma Saatleri
              </h3>
              <div className="mx-auto max-w-xs space-y-1">
                {info.operatingHours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="opacity-70">{getDayName(h.day)}</span>
                    <span className="font-medium">
                      {h.isClosed ? 'Kapali' : `${h.open} - ${h.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          <div className="text-center text-sm">
            {info.phone && <p className="opacity-80">{info.phone}</p>}

            {/* Social icon buttons */}
            {footer.showSocialLinks && info.socialLinks && (
              <div className="mt-3 flex justify-center gap-3">
                {info.socialLinks.instagram && (
                  <a
                    href={info.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                )}
                {info.socialLinks.facebook && (
                  <a
                    href={info.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Powered By */}
          {footer.poweredByVisible && (
            <p className="mt-6 text-center text-xs opacity-50">
              QR Menu ile desteklenmektedir
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
