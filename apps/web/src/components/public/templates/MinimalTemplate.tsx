import { TemplateProps } from './types';
import { formatPrice, getText, getDayName } from './utils';

export function MinimalTemplate({ categories, info, config, tableNumber, onAddToCart, isOrderingEnabled }: TemplateProps) {
  const { colors, footer } = config;

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: 'var(--font-dm-sans)',
      }}
    >
      {/* Minimal Header - large name, thin line, no images */}
      <header className="px-6 pb-4 pt-12">
        <div className="mx-auto max-w-lg">
          <h1 className="text-4xl font-medium tracking-tight">{info.businessName}</h1>
          {tableNumber && (
            <p className="mt-2 text-sm" style={{ color: colors.textSecondary }}>
              Masa {tableNumber}
            </p>
          )}
          <div className="mt-4 h-px" style={{ backgroundColor: colors.text }} />
        </div>
      </header>

      {/* Menu Content */}
      <main className="mx-auto max-w-lg px-6 py-6">
        {categories.map((cat, catIdx) => (
          <section key={cat.id} className="mb-10" aria-label={getText(cat.name)}>
            <h2
              className="mb-1 text-xs font-medium uppercase tracking-[0.2em]"
              style={{ color: colors.textSecondary }}
            >
              {getText(cat.name)}
            </h2>
            {cat.description && (
              <p className="mb-3 text-xs italic" style={{ color: colors.textSecondary + 'aa' }}>
                {getText(cat.description)}
              </p>
            )}

            <div>
              {cat.products.map((product, prodIdx) => (
                <article key={product.id}>
                  {/* Product row with dotted leader */}
                  <div className="flex items-center gap-1 py-2.5">
                    <span className="shrink-0 text-sm font-medium">
                      {getText(product.name)}
                    </span>
                    <span
                      className="flex-1 border-b border-dotted"
                      style={{ borderColor: colors.textSecondary + '40', minWidth: 20 }}
                    />
                    <span className="shrink-0 text-sm font-medium tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    {isOrderingEnabled && onAddToCart && product.isAvailable && (
                      <button
                        onClick={() => onAddToCart(product)}
                        className="ml-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform active:scale-90"
                        style={{ backgroundColor: colors.text, color: colors.background }}
                        aria-label={`${getText(product.name)} sepete ekle`}
                      >
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {/* Description - subtle, italic */}
                  {config.products.showDescription && product.description && (
                    <p className="-mt-1 mb-1 text-xs italic" style={{ color: colors.textSecondary }}>
                      {getText(product.description)}
                    </p>
                  )}

                  {/* Variants inline */}
                  {product.variants && product.variants.length > 0 && (
                    <p className="-mt-0.5 mb-1 text-xs" style={{ color: colors.textSecondary }}>
                      {product.variants.map((v) => (
                        `${getText(v.name)}${v.priceModifier > 0 ? ` +${formatPrice(v.priceModifier)}` : ''}`
                      )).join(' / ')}
                    </p>
                  )}

                  {/* Video Link */}
                  {product.videoUrl && (
                    <a
                      href={product.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mt-0.5 mb-1 inline-flex items-center gap-1 text-xs"
                      style={{ color: colors.primary }}
                    >
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Video
                    </a>
                  )}

                  {/* Thin separator between products */}
                  {prodIdx < cat.products.length - 1 && (
                    <div className="h-px" style={{ backgroundColor: colors.surface }} />
                  )}
                </article>
              ))}
            </div>

            {/* Category separator */}
            {catIdx < categories.length - 1 && (
              <div className="mt-6 h-px" style={{ backgroundColor: colors.text + '15' }} />
            )}
          </section>
        ))}
      </main>

      {/* Footer - minimal */}
      <footer className="px-6 pb-10 pt-4">
        <div className="mx-auto max-w-lg">
          <div className="h-px" style={{ backgroundColor: colors.text }} />

          <div className="mt-6 space-y-4 text-xs" style={{ color: colors.textSecondary }}>
            {/* Operating Hours - compact */}
            {footer.showOperatingHours && info.operatingHours && info.operatingHours.length > 0 && (
              <div>
                {info.operatingHours
                  .filter((h) => !h.isClosed)
                  .map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span>{getDayName(h.day)}</span>
                      <span>{h.open} — {h.close}</span>
                    </div>
                  ))}
              </div>
            )}

            {/* Contact */}
            <div className="space-y-0.5">
              {info.phone && <p>{info.phone}</p>}
              {info.website && (
                <p>
                  <a href={info.website} target="_blank" rel="noopener noreferrer">
                    {info.website.replace(/^https?:\/\//, '')}
                  </a>
                </p>
              )}
            </div>

            {/* Social - just text links */}
            {footer.showSocialLinks && info.socialLinks && (
              <div className="flex gap-4">
                {info.socialLinks.instagram && (
                  <a href={info.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="underline">
                    Instagram
                  </a>
                )}
                {info.socialLinks.facebook && (
                  <a href={info.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="underline">
                    Facebook
                  </a>
                )}
              </div>
            )}

            {footer.poweredByVisible && (
              <p className="pt-2" style={{ color: colors.textSecondary + '60' }}>
                QR Menu
              </p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
