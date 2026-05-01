import type { MetadataRoute } from 'next';
import { allPages, SITE_URL } from '@/lib/pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    { url: SITE_URL, lastModified: now, priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/locations`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/house-cleaning`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/lawn-care`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/car-detailing`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/pinecrest`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/kendall`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/palmetto-bay`, lastModified: now, priority: 0.8 }
  ];

  const programmatic = allPages.map((p) => ({
    url: `${SITE_URL}/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: p.priority === 'P1' ? 0.9 : 0.7
  }));

  return [...staticPages, ...programmatic];
}
