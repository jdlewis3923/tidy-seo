import pagesData from '@/data/pages.json';

export type PageData = {
  slug: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  keyword: string;
  service: string;
  serviceCategory: 'cleaning' | 'lawn' | 'detail';
  location: string;
  zipCodes: string[];
  frequency: string | null;
  pageType: string;
  headline: string;
  subheadline: string;
  primaryCTA: string;
  primaryCTAUrl: string;
  secondaryCTA: string;
  secondaryCTAUrl: string;
  benefits: string[];
  localRelevance: string;
  whyTidyHere: string;
  metaTitle: string;
  metaDescription: string;
  faq: { q: string; a: string }[];
  internalLinks: { label: string; url: string }[];
};

export const allPages = pagesData as PageData[];

export function getPageBySlug(slug: string): PageData | undefined {
  return allPages.find((p) => p.slug === slug);
}

export function pagesByService(category: 'cleaning' | 'lawn' | 'detail') {
  return allPages.filter((p) => p.serviceCategory === category);
}

export function pagesByLocation(location: string) {
  return allPages.filter((p) => p.location.toLowerCase() === location.toLowerCase());
}

export const SITE_URL = 'https://jointidy.co';
