import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinic';
import { useLanguage } from '../../context/LanguageContext';
import { GojiSealLogo } from './GojiSealLogo';

export const Footer: React.FC = () => {
  const { t, pick } = useLanguage();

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
    <footer className="bg-pine-dark text-rice border-t border-pine">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <GojiSealLogo className="w-11 h-11" />
              <div>
                <p className="font-serif text-xl font-bold text-rice">{CLINIC_INFO.brandZh}</p>
                <p className="text-xs uppercase tracking-widest text-bronze">{CLINIC_INFO.brandEn}</p>
              </div>
            </div>
            <p className="text-sm text-rice/80 leading-relaxed max-w-md">{t.footer.tagline}</p>
            <p className="text-xs text-rice/60 leading-relaxed max-w-md">{t.footer.privacyNote}</p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CLINIC_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md border border-white/15 text-xs text-rice/85 hover:border-bronze hover:text-bronze transition-colors"
              >
                Instagram
              </a>
              <a
                href={CLINIC_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md border border-white/15 text-xs text-rice/85 hover:border-bronze hover:text-bronze transition-colors"
              >
                Facebook
              </a>
              <a
                href={CLINIC_INFO.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md border border-white/15 text-xs text-rice/85 hover:border-bronze hover:text-bronze transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-bronze">{t.footer.quickLinks}</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-rice/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-base font-semibold text-bronze">
              {t.footer.clinicDetails}
            </h3>
            <ul className="space-y-3 text-sm text-rice/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <a
                  href={CLINIC_INFO.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {pick(CLINIC_INFO.address)}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <a
                  href={CLINIC_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {CLINIC_INFO.phoneDisplay} (WhatsApp / Tel)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <div>
                  <p>{pick(CLINIC_INFO.hours.days)}</p>
                  <p className="text-xs text-rice/70 mt-0.5">{pick(CLINIC_INFO.hours.summary)}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-rice/60">
          <p>{t.footer.copyright}</p>
          <p>{pick(CLINIC_INFO.mtrHint)}</p>
        </div>
      </div>
    </footer>
  );
};
