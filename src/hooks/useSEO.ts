import React, { createContext, useContext, useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';

export interface ArticleJsonLdInput {
  headline: string;
  description: string;
  authorName: string;
  datePublished: string;
  url: string;
  image?: string;
  inLanguage?: string;
}

export interface PageMetaOptions {
  title: string;
  description: string;
  keywords?: string[];
  canonicalPath?: string;
  noindex?: boolean;
  includeClinicJsonLd?: boolean;
  includePhysicianJsonLd?: boolean;
  articleJsonLd?: ArticleJsonLdInput;
}

export interface CollectedSEO {
  title: string;
  description: string;
  keywords?: string[];
  canonicalHref: string;
  noindex: boolean;
  ogType: 'website' | 'article';
  ogImage: string;
  clinicJsonLd?: Record<string, unknown>;
  physicianJsonLd?: Record<string, unknown>;
  articleJsonLd?: Record<string, unknown>;
}

const SEOCollectorContext = createContext<Partial<CollectedSEO> | null>(null);

export const SEOProvider: React.FC<{
  collector: Partial<CollectedSEO>;
  children: React.ReactNode;
}> = ({ collector, children }) =>
  React.createElement(SEOCollectorContext.Provider, { value: collector }, children);

const CLINIC_JSON_LD_ID = 'great-tcm-structured-data';
const PHYSICIAN_JSON_LD_ID = 'great-tcm-physician-structured-data';
const ARTICLE_JSON_LD_ID = 'great-tcm-article-structured-data';

function buildClinicJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${CLINIC_INFO.websiteUrl}/#clinic`,
    name: `${CLINIC_INFO.brandZh} ${CLINIC_INFO.brandEn}`,
    alternateName: [CLINIC_INFO.brandZh, CLINIC_INFO.brandEn],
    url: `${CLINIC_INFO.websiteUrl}/`,
    telephone: '+852 9056 6516',
    email: CLINIC_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '香港上環新街1號地下 (G/F, 1 New Street, Sheung Wan)',
      addressLocality: 'Sheung Wan',
      addressRegion: 'Hong Kong',
      addressCountry: 'HK',
    },
    openingHours: 'Mo-Su 09:30-19:30',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:30',
        closes: '13:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '15:00',
        closes: '19:30',
      },
    ],
    medicalSpecialty: 'TraditionalChineseMedicine',
    physician: DOCTORS.map((doc) => ({
      '@type': 'Physician',
      name: doc.name.zh,
      alternateName: doc.name.en,
      jobTitle: doc.title.zh,
    })),
  };
}

function buildPhysicianJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': DOCTORS.map((doc) => ({
      '@type': 'Physician',
      '@id': `${CLINIC_INFO.websiteUrl}/team#doctor-${doc.id}`,
      name: doc.name.zh,
      alternateName: doc.name.en,
      jobTitle: doc.title.zh,
      description: doc.bio.zh,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: '香港大學 The University of Hong Kong',
      },
      medicalSpecialty: doc.specialties.map((s) => s.zh),
      worksFor: {
        '@type': 'MedicalClinic',
        '@id': `${CLINIC_INFO.websiteUrl}/#clinic`,
        name: `${CLINIC_INFO.brandZh} ${CLINIC_INFO.brandEn}`,
        address: CLINIC_INFO.address.zh,
        telephone: '+852 9056 6516',
      },
    })),
  };
}

function buildArticleJsonLd(input: ArticleJsonLdInput): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['Article', 'MedicalWebPage'],
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    inLanguage: input.inLanguage ?? 'zh-HK',
    author: {
      '@type': 'Person',
      name: input.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: `${CLINIC_INFO.brandZh} ${CLINIC_INFO.brandEn}`,
      url: `${CLINIC_INFO.websiteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${CLINIC_INFO.websiteUrl}/images/logo-black.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.url,
    },
    ...(input.image ? { image: input.image } : {}),
  };
}

function upsertMetaTag(name: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertPropertyMeta(property: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.content = content;
}

function syncJsonLdScript(id: string, data?: Record<string, unknown>): void {
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (data) {
    const scriptEl = existing ?? document.createElement('script');
    scriptEl.id = id;
    scriptEl.type = 'application/ld+json';
    scriptEl.text = JSON.stringify(data);
    if (!existing) {
      document.head.appendChild(scriptEl);
    }
  } else if (existing) {
    existing.remove();
  }
}

export function usePageMeta({
  title,
  description,
  keywords,
  canonicalPath,
  noindex = false,
  includeClinicJsonLd = false,
  includePhysicianJsonLd = false,
  articleJsonLd,
}: PageMetaOptions): void {
  const collector = useContext(SEOCollectorContext);
  const keywordsString = keywords?.join(', ') ?? '';

  const resolvedPath =
    canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const normalizedPath = resolvedPath.startsWith('/') ? resolvedPath : `/${resolvedPath}`;
  const canonicalHref = `${CLINIC_INFO.websiteUrl}${normalizedPath}`;
  const ogImage =
    articleJsonLd?.image ?? `${CLINIC_INFO.websiteUrl}/images/clinic-reishi-desk.jpg`;
  const ogType: 'website' | 'article' = articleJsonLd ? 'article' : 'website';

  const clinicData = includeClinicJsonLd ? buildClinicJsonLd() : undefined;
  const physicianData = includePhysicianJsonLd ? buildPhysicianJsonLd() : undefined;
  const articleData = articleJsonLd ? buildArticleJsonLd(articleJsonLd) : undefined;

  // Populate SSR collector synchronously during renderToString
  if (collector) {
    collector.title = title;
    collector.description = description;
    collector.keywords = keywords;
    collector.canonicalHref = canonicalHref;
    collector.noindex = noindex;
    collector.ogType = ogType;
    collector.ogImage = ogImage;
    collector.clinicJsonLd = clinicData;
    collector.physicianJsonLd = physicianData;
    collector.articleJsonLd = articleData;
  }

  useEffect(() => {
    document.title = title;
    upsertMetaTag('description', description);

    if (keywordsString) {
      upsertMetaTag('keywords', keywordsString);
    } else {
      const existingKeywords = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
      if (existingKeywords) existingKeywords.remove();
    }

    let metaRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      if (!metaRobots) {
        metaRobots = document.createElement('meta');
        metaRobots.name = 'robots';
        document.head.appendChild(metaRobots);
      }
      metaRobots.content = 'noindex, nofollow';
    } else if (metaRobots) {
      metaRobots.remove();
    }

    let linkCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonicalHref;

    upsertPropertyMeta('og:site_name', `${CLINIC_INFO.brandZh} ${CLINIC_INFO.shortBrandEn}`);
    upsertPropertyMeta('og:type', ogType);
    upsertPropertyMeta('og:url', canonicalHref);
    upsertPropertyMeta('og:title', title);
    upsertPropertyMeta('og:description', description);
    upsertPropertyMeta('og:image', ogImage);

    syncJsonLdScript(CLINIC_JSON_LD_ID, clinicData);
    syncJsonLdScript(PHYSICIAN_JSON_LD_ID, physicianData);
    syncJsonLdScript(ARTICLE_JSON_LD_ID, articleData);
  }, [
    title,
    description,
    keywordsString,
    canonicalHref,
    noindex,
    ogType,
    ogImage,
    includeClinicJsonLd,
    includePhysicianJsonLd,
    articleJsonLd?.headline,
    articleJsonLd?.url,
    articleJsonLd?.datePublished,
  ]);
}

/** Backwards-compatible alias for existing pages */
export const useSEO = usePageMeta;
