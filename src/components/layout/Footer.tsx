import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../../data/clinic';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { language, t, pick } = useLanguage();

  const quickLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/cases', label: t.nav.cases },
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
    { to: '/booking', label: t.nav.bookCta },
  ];

  return (
    <footer className="bg-rice-secondary border-t border-rice-border text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-rice-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/logo-black.png`}
                alt={CLINIC_INFO.brandZh}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain mix-blend-multiply"
              />
              <div>
                <p className="font-serif text-lg font-medium tracking-wider text-ink">
                  {CLINIC_INFO.brandZh}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-ink-caption">
                  {CLINIC_INFO.brandEn}
                </p>
              </div>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-5 pt-2 text-xs tracking-wider text-ink-muted">
              <a
                href={CLINIC_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amberwarm transition-colors"
              >
                Instagram
              </a>
              <a
                href={CLINIC_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amberwarm transition-colors"
              >
                Facebook
              </a>
              <a
                href={CLINIC_INFO.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amberwarm transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-ink-caption">
              {t.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-ink-caption">
              {t.footer.clinicDetails}
            </h3>
            <div className="space-y-3 text-sm text-ink-muted leading-relaxed">
              <p>
                <a
                  href={CLINIC_INFO.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-amberwarm transition-colors"
                >
                  {pick(CLINIC_INFO.address)}
                </a>
                <span className="block text-xs text-ink-caption mt-0.5">
                  {pick(CLINIC_INFO.mtrHint)}
                </span>
              </p>
              <p>
                <a
                  href={CLINIC_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay} (WhatsApp / Tel)
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-ink transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
              <p className="text-xs text-ink-caption pt-1">
                {pick(CLINIC_INFO.hours.summary)}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-caption">
          <p>{t.footer.copyright}</p>
          <p className="max-w-xl leading-relaxed">
            {language === 'zh-HK' ? t.footer.privacyNote : t.footer.privacyNote}
          </p>
        </div>
      </div>
    </footer>
  );
};
