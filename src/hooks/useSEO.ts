import { useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';

interface SEOOptions {
  title: string;
  description: string;
  noindex?: boolean;
  includeClinicJsonLd?: boolean;
}

const JSON_LD_ID = 'great-tcm-structured-data';

export function useSEO({
  title,
  description,
  noindex = false,
  includeClinicJsonLd = false,
}: SEOOptions): void {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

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

    if (includeClinicJsonLd) {
      let scriptEl = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = JSON_LD_ID;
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
  }, [title, description, noindex, includeClinicJsonLd]);
}
