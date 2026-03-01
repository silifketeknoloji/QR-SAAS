import { MetadataRoute } from 'next';

const API_URL = process.env.API_URL || 'http://localhost:4000';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    {
      url: APP_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  // Fetch all active tenant slugs for menu pages
  try {
    const res = await fetch(`${API_URL}/api/v1/public/sitemap-slugs`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const slugs: string[] = await res.json();
      for (const slug of slugs) {
        entries.push({
          url: `${APP_URL}/m/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'daily',
          priority: 0.8,
        });
      }
    }
  } catch {
    // silently fail - sitemap will just have the homepage
  }

  return entries;
}
