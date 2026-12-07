import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import { CollectedSEO, SEOProvider } from './hooks/useSEO';
import { SPECIALTIES } from './data/specialties';
import { KNOWLEDGE_ENTRIES } from './data/cases';
import { CLINIC_INFO } from './data/clinic';

export interface SitemapEntry {
  path: string;
  priority: string;
  lastmod?: string;
}

export interface LegacyRedirect {
  from: string;
  to: string;
}

export const PUBLIC_PRERENDER_ROUTES: string[] = [
  '/',
  '/about',
  '/services',
  ...SPECIALTIES.map((sp) => `/services/${sp.slug}`),
  '/team',
  '/doctors',
  '/reviews',
  '/quiz',
  '/shop',
  '/booking',
  '/cases',
  ...SPECIALTIES.map((sp) => `/cases/category/${sp.slug}`),
  ...KNOWLEDGE_ENTRIES.map((entry) => `/cases/${entry.slug}`),
];

export const NOINDEX_ROUTES: string[] = ['/feedback'];

export const SITEMAP_ENTRIES: SitemapEntry[] = [
  { path: '/', priority: '1.0' },
  { path: '/about', priority: '0.8' },
  { path: '/services', priority: '0.9' },
  ...SPECIALTIES.map((sp) => ({
    path: `/services/${sp.slug}`,
    priority: '0.8',
  })),
  { path: '/team', priority: '0.8' },
  { path: '/reviews', priority: '0.8' },
  { path: '/quiz', priority: '0.7' },
  { path: '/shop', priority: '0.7' },
  { path: '/booking', priority: '0.9' },
  { path: '/cases', priority: '0.9' },
  ...SPECIALTIES.map((sp) => ({
    path: `/cases/category/${sp.slug}`,
    priority: '0.8',
  })),
  ...KNOWLEDGE_ENTRIES.map((entry) => ({
    path: `/cases/${entry.slug}`,
    priority: '0.8',
    lastmod: entry.publishedAt,
  })),
];

export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  { from: '/zh', to: '/' },
  { from: '/zh/home', to: '/' },
  { from: '/zh/homepage-inspiro', to: '/' },
  { from: '/zh/our-team', to: '/team' },
  { from: '/zh/services', to: '/services' },
  { from: '/zh/about', to: '/about' },
  { from: '/zh/contact', to: '/booking' },
  { from: '/zh/booking', to: '/booking' },
  { from: '/zh/shop', to: '/shop' },
  { from: '/zh/articles', to: '/cases' },
  { from: '/zh/cases', to: '/cases' },
];

export const SITE_BASE_URL = CLINIC_INFO.websiteUrl;

export function render(url: string): { html: string; seo: Partial<CollectedSEO> } {
  const seoCollector: Partial<CollectedSEO> = {};

  const html = renderToString(
    <React.StrictMode>
      <SEOProvider collector={seoCollector}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SEOProvider>
    </React.StrictMode>
  );

  return { html, seo: seoCollector };
}
