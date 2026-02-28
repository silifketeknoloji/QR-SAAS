import { headers } from 'next/headers';
import Link from 'next/link';

async function getMenuData(slug: string) {
  const apiUrl = process.env.API_URL || 'http://localhost:4000';
  try {
    const [menuRes, infoRes, templateRes] = await Promise.all([
      fetch(`${apiUrl}/api/v1/public/${slug}/menu`, { next: { revalidate: 60 } }),
      fetch(`${apiUrl}/api/v1/public/${slug}/info`, { next: { revalidate: 60 } }),
      fetch(`${apiUrl}/api/v1/public/${slug}/template`, { next: { revalidate: 60 } }),
    ]);

    const menu = menuRes.ok ? await menuRes.json() : null;
    const info = infoRes.ok ? await infoRes.json() : null;
    const template = templateRes.ok ? await templateRes.json() : null;
    return { menu, info, template };
  } catch {
    return { menu: null, info: null, template: null };
  }
}

export default async function PublicMenuPage() {
  const headersList = headers();
  const slug = headersList.get('x-tenant-slug') || '';

  if (!slug) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Menu bulunamadi</p>
      </div>
    );
  }

  const { menu, info, template } = await getMenuData(slug);

  if (!menu || !info) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Menu yukleniyor...</p>
      </div>
    );
  }

  const colors = template?.config?.colors || {
    primary: '#E63946',
    background: '#FFFFFF',
    text: '#1D3557',
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        ['--color-primary' as any]: colors.primary,
      }}
    >
      {/* Header */}
      <header className="border-b px-4 py-6 text-center">
        {info.logoUrl && (
          <img
            src={info.logoUrl}
            alt={info.businessName}
            className="mx-auto mb-3 h-16 w-16 rounded-full object-cover"
          />
        )}
        <h1 className="text-2xl font-bold">{info.businessName}</h1>
        {info.description && <p className="mt-1 text-sm opacity-70">{info.description}</p>}
      </header>

      {/* Categories */}
      <nav className="overflow-x-auto border-b">
        <div className="flex gap-1 px-4 py-3">
          {menu.categories?.map((cat: any) => (
            <a
              key={cat.id}
              href={`#cat-${cat.id}`}
              className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100"
            >
              {cat.name?.tr || cat.name?.en}
            </a>
          ))}
        </div>
      </nav>

      {/* Menu Content */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        {menu.categories?.map((cat: any) => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-8">
            <h2 className="mb-4 text-lg font-bold" style={{ color: colors.primary }}>
              {cat.name?.tr || cat.name?.en}
            </h2>
            {cat.description && (
              <p className="mb-3 text-sm opacity-60">
                {cat.description?.tr || cat.description?.en}
              </p>
            )}
            <div className="space-y-3">
              {cat.products?.map((product: any) => (
                <div
                  key={product.id}
                  className="flex items-start gap-4 rounded-xl border p-4 transition-shadow hover:shadow-sm"
                >
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name?.tr}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <h3 className="font-medium">{product.name?.tr || product.name?.en}</h3>
                      <span
                        className="ml-2 whitespace-nowrap font-bold"
                        style={{ color: colors.primary }}
                      >
                        {new Intl.NumberFormat('tr-TR', {
                          style: 'currency',
                          currency: 'TRY',
                        }).format(product.price)}
                      </span>
                    </div>
                    {product.description && (
                      <p className="mt-1 text-sm opacity-60">
                        {product.description?.tr || product.description?.en}
                      </p>
                    )}
                    {product.variants?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {product.variants.map((v: any) => (
                          <span
                            key={v.id}
                            className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                          >
                            {v.name?.tr || v.name?.en} (+{v.priceModifier} TL)
                          </span>
                        ))}
                      </div>
                    )}
                    {product.allergens?.length > 0 && (
                      <div className="mt-2 flex gap-1">
                        {product.allergens.map((a: string) => (
                          <span
                            key={a}
                            className="rounded bg-yellow-100 px-1.5 py-0.5 text-xs text-yellow-700"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t px-4 py-6 text-center text-sm opacity-50">
        {info.phone && <p>{info.phone}</p>}
        <p className="mt-2">QR Menu ile desteklenmektedir</p>
      </footer>
    </div>
  );
}
