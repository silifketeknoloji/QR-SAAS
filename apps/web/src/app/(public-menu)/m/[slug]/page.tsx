import { Metadata } from 'next';
import type { CategoryData, BusinessInfo, TemplateConfig } from '@/components/public/templates';
import { QrTracker } from './qr-tracker';
import { MenuWithCart } from './MenuWithCart';
import Script from 'next/script';

const API_URL = process.env.API_URL || 'http://localhost:4000';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'http://localhost:3000';

async function getMenuData(slug: string) {
  try {
    const [menuRes, infoRes, templateRes, orderingRes] = await Promise.all([
      fetch(`${API_URL}/api/v1/public/${slug}/menu`, { next: { revalidate: 60 } }),
      fetch(`${API_URL}/api/v1/public/${slug}/info`, { next: { revalidate: 60 } }),
      fetch(`${API_URL}/api/v1/public/${slug}/template`, { next: { revalidate: 60 } }),
      fetch(`${API_URL}/api/v1/public/${slug}/ordering-enabled`, { next: { revalidate: 60 } }),
    ]);

    const menu: { categories: CategoryData[] } | null = menuRes.ok ? await menuRes.json() : null;
    const info: BusinessInfo | null = infoRes.ok ? await infoRes.json() : null;
    const template: { config: TemplateConfig } | null = templateRes.ok ? await templateRes.json() : null;
    const ordering: { enabled: boolean } | null = orderingRes.ok ? await orderingRes.json() : null;
    return { menu, info, template, orderingEnabled: ordering?.enabled ?? false };
  } catch {
    return { menu: null, info: null, template: null, orderingEnabled: false };
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const res = await fetch(`${API_URL}/api/v1/public/${params.slug}/info`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { title: 'Menu' };
    const info: BusinessInfo = await res.json();

    const menuUrl = `${APP_URL}/m/${params.slug}`;
    const description = info.description || `${info.businessName} dijital menu`;

    return {
      title: `${info.businessName} - Menu`,
      description,
      alternates: {
        canonical: menuUrl,
      },
      openGraph: {
        title: `${info.businessName} - Menu`,
        description,
        type: 'website',
        url: menuUrl,
        siteName: 'QR Menu',
        locale: 'tr_TR',
        ...(info.logoUrl && { images: [{ url: info.logoUrl, width: 200, height: 200 }] }),
      },
      twitter: {
        card: 'summary',
        title: `${info.businessName} - Menu`,
        description,
        ...(info.logoUrl && { images: [info.logoUrl] }),
      },
      other: {
        'theme-color': '#E63946',
      },
    };
  } catch {
    return { title: 'Menu' };
  }
}

export default async function PublicMenuSlugPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { t?: string };
}) {
  const { slug } = params;
  const tableNumber = searchParams.t;

  const { menu, info, template, orderingEnabled } = await getMenuData(slug);

  if (!menu || !info) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-700">Menu bulunamadi</p>
          <p className="mt-2 text-sm text-gray-400">
            Bu isletme mevcut degil veya menu henuz olusturulmamis.
          </p>
        </div>
      </div>
    );
  }

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: info.businessName,
    ...(info.description && { description: info.description }),
    ...(info.logoUrl && { image: info.logoUrl }),
    ...(info.phone && { telephone: info.phone }),
    url: `${APP_URL}/m/${slug}`,
    servesCuisine: 'Restaurant',
    ...(info.address && {
      address: {
        '@type': 'PostalAddress',
        ...(typeof info.address === 'object' && info.address !== null
          ? {
              streetAddress: (info.address as Record<string, string>).street,
              addressLocality: (info.address as Record<string, string>).city,
              addressCountry: (info.address as Record<string, string>).country || 'TR',
            }
          : {}),
      },
    }),
    hasMenu: {
      '@type': 'Menu',
      name: `${info.businessName} Menu`,
      hasMenuSection: (menu.categories || []).map((cat) => ({
        '@type': 'MenuSection',
        name: cat.name?.tr || cat.name?.en || '',
        hasMenuItem: (cat.products || []).map((p) => ({
          '@type': 'MenuItem',
          name: p.name?.tr || p.name?.en || '',
          ...(p.description?.tr && { description: p.description.tr }),
          offers: {
            '@type': 'Offer',
            price: String(p.price),
            priceCurrency: 'TRY',
          },
        })),
      })),
    },
  };

  return (
    <>
      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <QrTracker />
      <MenuWithCart
        categories={menu.categories || []}
        info={info}
        config={template?.config || null}
        tableNumber={tableNumber}
        slug={slug}
        orderingEnabled={orderingEnabled}
      />
    </>
  );
}
