import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../../data/clinic';
import { useLanguage } from '../../context/LanguageContext';
import { buildBookingWhatsAppUrl } from '../../services/whatsapp';

export const Footer: React.FC = () => {
  const { language, t, pick } = useLanguage();

  const quickLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
    { to: '/cases', label: t.nav.cases },
    { to: '/booking', label: t.nav.bookCta },
  ];

  return (
    <footer className="bg-roast text-sumi-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-14 sm:space-y-16">
        {/* Top Two-Column Reservation Box (kiyasuya.jp inspired) */}
        <div className="border border-[rgba(234,228,218,0.18)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[rgba(234,228,218,0.18)]">
          {/* Left Box: Online Consultation Booking */}
          <div className="p-8 sm:p-10 space-y-4">
            <p className="text-xs tracking-[0.22em] text-persimmon uppercase">
              {language === 'zh-HK'
                ? '線上預約・初診及複診'
                : 'ONLINE BOOKING · INITIAL & FOLLOW-UP'}
            </p>
            <div>
              <Link
                to="/booking"
                className="inline-block font-serif text-xl sm:text-2xl tracking-[0.16em] text-washi border-b border-[rgba(234,228,218,0.45)] hover:border-persimmon hover:text-persimmon pb-1.5 transition-colors"
              >
                {language === 'zh-HK' ? '預約靜心問診 →' : 'Book Consultation →'}
              </Link>
            </div>
            <p className="text-xs text-sumi-light/70 leading-[1.8]">
              {language === 'zh-HK'
                ? '一人一方，為初診與覆診預留充裕問診時間'
                : 'Unhurried one-on-one consultations tailored to your constitution'}
            </p>
          </div>

          {/* Right Box: Sheung Wan Clinic WhatsApp & Hours */}
          <div className="p-8 sm:p-10 space-y-4">
            <p className="text-xs tracking-[0.22em] text-persimmon uppercase">
              {language === 'zh-HK'
                ? '上環門診・WHATSAPP 查詢'
                : 'SHEUNG WAN CLINIC · WHATSAPP'}
            </p>
            <div>
              <a
                href={buildBookingWhatsAppUrl({ language })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-serif text-xl sm:text-2xl tracking-[0.1em] text-washi border-b border-[rgba(234,228,218,0.45)] hover:border-persimmon hover:text-persimmon pb-1.5 transition-colors"
              >
                {CLINIC_INFO.phoneDisplay} →
              </a>
            </div>
            <p className="text-xs text-sumi-light/70 leading-[1.8]">
              {pick(CLINIC_INFO.hours.summary)}
            </p>
          </div>
        </div>

        {/* kiyasuya-style Quiet Hospitality Notes */}
        <div className="space-y-1.5 text-xs tracking-[0.06em] text-[#B4AA9B] leading-[1.85] -mt-8 sm:-mt-10 pb-2">
          <p>
            ●{' '}
            {language === 'zh-HK'
              ? '如欲查詢當日門診或急症痛症預約，歡迎直接透過 WhatsApp 聯絡診所姑娘。'
              : 'For same-day consultations or acute pain inquiries, feel free to message our clinic reception via WhatsApp.'}
          </p>
          <p>
            ●{' '}
            {language === 'zh-HK'
              ? '初診建議提前 5–10 分鐘到診，如有近期化驗或影像報告歡迎一併攜帶參考。'
              : 'First-time visitors are kindly advised to arrive 5–10 minutes early and bring any recent lab or imaging reports.'}
          </p>
        </div>

        {/* Lower Brand, Links & Clinic Address */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(234,228,218,0.18)]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/logo-black.png`}
                alt={CLINIC_INFO.brandZh}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain invert brightness-200 mix-blend-screen"
              />
              <div>
                <p className="font-serif text-lg font-medium tracking-[0.16em] text-washi">
                  {CLINIC_INFO.brandZh}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sumi-light/60">
                  {CLINIC_INFO.brandEn}
                </p>
              </div>
            </div>
            <p className="text-sm text-sumi-light/80 leading-[1.9] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-5 pt-2 text-xs tracking-wider text-sumi-light/75">
              <a
                href={CLINIC_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-persimmon transition-colors"
              >
                Instagram
              </a>
              <a
                href={CLINIC_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-persimmon transition-colors"
              >
                Facebook
              </a>
              <a
                href={CLINIC_INFO.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-persimmon transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-sumi-light/55">
              {t.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sumi-light/80 hover:text-persimmon transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-sumi-light/55">
              {t.footer.clinicDetails}
            </h3>
            <div className="space-y-3 text-sm text-sumi-light/80 leading-[1.8]">
              <p>
                <a
                  href={CLINIC_INFO.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-washi hover:text-persimmon transition-colors"
                >
                  {pick(CLINIC_INFO.address)}
                </a>
                <span className="block text-xs text-sumi-light/60 mt-1">
                  {pick(CLINIC_INFO.mtrHint)}
                </span>
              </p>
              <p>
                <a
                  href={CLINIC_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-washi transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay} (WhatsApp / Tel)
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-washi transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sumi-light/55">
          <p>
            © 2026 {CLINIC_INFO.brandZh} {CLINIC_INFO.brandEn} ·{' '}
            {language === 'zh-HK' ? '順應天時・調和身心' : 'Harmony Through Every Season'}
          </p>
          <p className="max-w-xl leading-relaxed">{t.footer.privacyNote}</p>
        </div>
      </div>
    </footer>
  );
};
