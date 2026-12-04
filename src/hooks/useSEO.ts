import { useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';

export interface ArticleJsonLdInput {
  headline: string;
  description: string;
  authorName: string;
  datePublished: string;
  url: string;
  image?: string;
}

export interface PageMetaOptions {
  title: string;
  description: string;
  keywords?: string[];
  canonicalPath?: string;
  noindex?: boolean;
  includeClinicJsonLd?: boolean;
  articleJsonLd?: ArticleJsonLdInput;
}

const CLINIC_JSON_LD_ID = 'great-tcm-structured-data';
const ARTICLE_JSON_LD_ID = 'great-tcm-article-structured-data';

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

export function usePageMeta({
  title,
  description,
  keywords,
  canonicalPath,
  noindex = false,
  includeClinicJsonLd = false,
  articleJsonLd,
}: PageMetaOptions): void {
  const keywordsString = keywords?.join(', ') ?? '';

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

    // Dynamic canonical URL & Open Graph URLs (https://www.greattcm.com)
    const path =
      canonicalPath ??
      (typeof window !== 'undefined' ? window.location.pathname : '/');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalHref = `${CLINIC_INFO.websiteUrl}${normalizedPath}`;
    let linkCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.rel = 'canonical';
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.href = canonicalHref;

    upsertPropertyMeta('og:site_name', `${CLINIC_INFO.brandZh} ${CLINIC_INFO.shortBrandEn}`);
    upsertPropertyMeta('og:type', articleJsonLd ? 'article' : 'website');
    upsertPropertyMeta('og:url', canonicalHref);
    upsertPropertyMeta('og:title', title);
    upsertPropertyMeta('og:description', description);
    upsertPropertyMeta(
      'og:image',
      articleJsonLd?.image ?? `${CLINIC_INFO.websiteUrl}/images/clinic-reishi-desk.jpg`
    );

    // MedicalClinic JSON-LD
    if (includeClinicJsonLd) {
      let scriptEl = document.getElementById(CLINIC_JSON_LD_ID) as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = CLINIC_JSON_LD_ID;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: `${CLINIC_INFO.brandZh} ${CLINIC_INFO.brandEn}`,
        url: CLINIC_INFO.websiteUrl,
        telephone: '+85290566516',
        email: CLINIC_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'G/F, 1 New Street, Sheung Wan',
          addressLocality: 'Hong Kong',
          addressCountry: 'HK',
        },
        openingHours: 'Mo-Su 09:30-19:30',
        medicalSpecialty: 'TraditionalChineseMedicine',
        physician: DOCTORS.map((doc) => ({
          '@type': 'Physician',
          name: doc.name.zh,
          alternateName: doc.name.en,
          description: doc.registration.zh,
        })),
      });
    }

    // Article JSON-LD (for /cases/:slug)
    const existingArticleLd = document.getElementById(ARTICLE_JSON_LD_ID) as HTMLScriptElement | null;
    if (articleJsonLd) {
      const scriptEl = existingArticleLd ?? document.createElement('script');
      scriptEl.id = ARTICLE_JSON_LD_ID;
      scriptEl.type = 'application/ld+json';
      scriptEl.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: articleJsonLd.headline,
        description: articleJsonLd.description,
        datePublished: articleJsonLd.datePublished,
        author: {
          '@type': 'Person',
          name: articleJsonLd.authorName,
        },
        publisher: {
          '@type': 'Organization',
          name: `${CLINIC_INFO.brandZh} ${CLINIC_INFO.brandEn}`,
          url: CLINIC_INFO.websiteUrl,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleJsonLd.url,
        },
        ...(articleJsonLd.image ? { image: articleJsonLd.image } : {}),
      });
      if (!existingArticleLd) {
        document.head.appendChild(scriptEl);
      }
    } else if (existingArticleLd) {
      existingArticleLd.remove();
    }
  }, [
    title,
    description,
    keywordsString,
    canonicalPath,
    noindex,
    includeClinicJsonLd,
    articleJsonLd,
  ]);
}

/** Backwards-compatible alias for existing pages */
export const useSEO = usePageMeta;
