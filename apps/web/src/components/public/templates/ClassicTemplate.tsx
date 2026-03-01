import Image from 'next/image';
import { TemplateProps } from './types';
import { formatPrice, getText, getDayName } from './utils';

export function ClassicTemplate({ categories, info, config, tableNumber, onAddToCart, isOrderingEnabled }: TemplateProps) {
  const { colors, footer } = config;

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: 'var(--font-inter)',
      }}
    >
      {/* Cover + Header */}
      <header className="relative">
        {config.header.coverImage.enabled && info.coverImageUrl ? (
          <div className="relative" style={{ height: config.header.coverImage.height }}>
            <Image
              src={info.coverImageUrl}
              alt={info.businessName}
              fill
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{ backgroundColor: `rgba(0,0,0,${config.header.coverImage.overlay})` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h1
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {info.businessName}
              </h1>
              {config.header.showDescription && info.description && (
                <p className="mt-2 max-w-md text-center text-sm opacity-90">{info.description}</p>
              )}
            </div>
          </div>
        ) : (
          <div
            className="px-4 py-8 text-center"
            style={{ backgroundColor: colors.headerBackground, color: colors.headerText }}
          >
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {info.businessName}
            </h1>
            {config.header.showDescription && info.description && (
              <p className="mt-2 text-sm opacity-80">{info.description}</p>
            )}
          </div>
        )}

        {/* Rounded logo overlapping cover/content boundary */}
        {config.header.showLogo && info.logoUrl && (
          <div className="flex justify-center" style={{ marginTop: '-32px', position: 'relative', zIndex: 10 }}>
            <Image
              src={info.logoUrl}
              alt={info.businessName}
              width={64}
              height={64}
              className="rounded-full border-4 object-cover shadow-lg"
              style={{ borderColor: colors.background }}
              priority
            />
          </div>
        )}

        {/* Table number badge */}
        {tableNumber && (
          <div className="mt-3 text-center">
            <span
              className="inline-block rounded-full px-4 py-1.5 text-sm font-semibold text-white shadow"
              style={{ backgroundColor: colors.primary }}
            >
              Masa {tableNumber}
            </span>
          </div>
        )}
      </header>

      {/* Horizontal scroll category pills */}
      {categories.length > 1 && (
        <nav className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur-sm" aria-label="Kategoriler">
          <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#cat-${cat.id}`}
                className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all hover:shadow-sm"
                style={{ borderColor: colors.primary + '30', color: colors.text }}
              >
                {config.categories.showImages && cat.imageUrl && (
                  <Image
                    src={cat.imageUrl}
                    alt={getText(cat.name)}
                    width={24}
                    height={24}
                    className="rounded-full object-cover"
                  />
                )}
                {getText(cat.name)}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Menu Content */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        {categories.map((cat) => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-10" aria-label={getText(cat.name)}>
            <div className="mb-4 border-b pb-2" style={{ borderColor: colors.primary + '20' }}>
              <h2
                className="text-xl"
                style={{ fontFamily: 'var(--font-playfair)', fontWeight: 700, color: colors.primary }}
              >
                {getText(cat.name)}
              </h2>
              {cat.description && (
                <p className="mt-1 text-sm" style={{ color: colors.textSecondary }}>
                  {getText(cat.description)}
                </p>
              )}
            </div>

            <div className="space-y-3">
              {cat.products.map((product) => (
                <article
                  key={product.id}
                  className="flex gap-4 rounded-xl border p-3 transition-shadow hover:shadow-md"
                  style={{
                    borderColor: product.isFeatured ? colors.accent + '60' : colors.surface,
                    backgroundColor: product.isFeatured ? colors.accent + '08' : 'transparent',
                  }}
                >
                  {/* Product image - square, left side */}
                  {config.products.showImages && product.imageUrl && (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={product.imageUrl}
                        alt={getText(product.name)}
                        fill
                        className="object-cover"
                        loading="lazy"
                        sizes="80px"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold leading-tight">
                        {product.isFeatured && config.products.showBadges && (
                          <span className="mr-1" style={{ color: colors.accent }}>★</span>
                        )}
                        {getText(product.name)}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold" style={{ color: colors.primary }}>
                          {formatPrice(product.price)}
                        </span>
                        {isOrderingEnabled && onAddToCart && product.isAvailable && (
                          <button
                            onClick={() => onAddToCart(product)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-sm transition-transform active:scale-90"
                            style={{ backgroundColor: colors.primary }}
                            aria-label={`${getText(product.name)} sepete ekle`}
                          >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>

                    {config.products.showDescription && product.description && (
                      <p className="mt-1 text-sm leading-snug" style={{ color: colors.textSecondary }}>
                        {getText(product.description)}
                      </p>
                    )}

                    {/* Variants */}
                    {product.variants && product.variants.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {product.variants.map((v) => (
                          <span
                            key={v.id}
                            className="rounded-full px-2 py-0.5 text-xs"
                            style={{ backgroundColor: colors.surface, color: colors.textSecondary }}
                          >
                            {getText(v.name)} {v.priceModifier > 0 && `(+${formatPrice(v.priceModifier)})`}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Allergens */}
                    {product.allergens && product.allergens.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {product.allergens.map((a) => (
                          <span
                            key={a}
                            className="rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-700"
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
                        className="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
                        style={{ backgroundColor: colors.accent + '15', color: colors.accent }}
                      >
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        Video
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer
        className="border-t px-4 py-8"
        style={{ borderColor: colors.surface }}
      >
        <div className="mx-auto max-w-2xl">
          {/* Operating Hours */}
          {footer.showOperatingHours && info.operatingHours && info.operatingHours.length > 0 && (
            <div className="mb-6">
              <h3
                className="mb-3 text-center text-sm font-bold uppercase tracking-wider"
                style={{ color: colors.textSecondary }}
              >
                Calisma Saatleri
              </h3>
              <div className="mx-auto max-w-xs space-y-1">
                {info.operatingHours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span style={{ color: colors.textSecondary }}>{getDayName(h.day)}</span>
                    <span className="font-medium">
                      {h.isClosed ? 'Kapali' : `${h.open} - ${h.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact & Social */}
          <div className="text-center text-sm" style={{ color: colors.textSecondary }}>
            {info.phone && <p>{info.phone}</p>}
            {info.website && (
              <p className="mt-1">
                <a href={info.website} target="_blank" rel="noopener noreferrer" className="underline">
                  {info.website.replace(/^https?:\/\//, '')}
                </a>
              </p>
            )}
            {footer.showSocialLinks && info.socialLinks && (
              <div className="mt-3 flex justify-center gap-4">
                {info.socialLinks.instagram && (
                  <a href={info.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                )}
                {info.socialLinks.facebook && (
                  <a href={info.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Powered By */}
          {footer.poweredByVisible && (
            <p className="mt-6 text-center text-xs" style={{ color: colors.textSecondary + '80' }}>
              QR Menu ile desteklenmektedir
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
