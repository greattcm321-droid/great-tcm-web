import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarCheck, Globe, MapPin, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinic';
import { useLanguage } from '../../context/LanguageContext';
import { useClinicOpenStatus } from '../../hooks/useClinicOpenStatus';
import { GojiSealLogo } from './GojiSealLogo';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t, pick } = useLanguage();
  const openStatus = useClinicOpenStatus();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/cases', label: t.nav.cases },
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
  ];

  const statusConfig = {
    open: {
      dotClass: 'bg-emerald-500',
      pillClass: 'bg-emerald-500/15 text-emerald-100 border-emerald-400/30',
      label: t.status.open,
    },
    lunch: {
      dotClass: 'bg-amber-400',
      pillClass: 'bg-amber-400/15 text-amber-100 border-amber-300/30',
      label: t.status.lunch,
    },
    closed: {
      dotClass: 'bg-rose-300',
      pillClass: 'bg-white/10 text-rice/90 border-white/20',
      label: t.status.closed,
    },
  }[openStatus];

  return (
    <header className="sticky top-0 z-40 border-b border-rice-border bg-rice/95 backdrop-blur-md">
      {/* Live Clinic Status Strip (HKT) */}
      <div className="bg-pine text-rice text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${statusConfig.pillClass} font-medium`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotClass}`} />
              {statusConfig.label}
            </span>
            <span className="hidden sm:inline text-rice/85">{pick(CLINIC_INFO.hours.summary)}</span>
          </div>
          <div className="flex items-center gap-4 text-rice/90">
            <a
              href={CLINIC_INFO.googleMapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 hover:text-bronze transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              {pick(CLINIC_INFO.address)}
            </a>
            <span className="text-rice/80">{t.status.whatsapp24h}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label={language === 'zh-HK' ? '主導覽列' : 'Main Navigation'}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0 group"
        >
          <GojiSealLogo className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl font-bold text-pine tracking-wide">
              {CLINIC_INFO.brandZh}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-ink-caption font-medium">
              Great TCM Clinic
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-pine-tint text-pine font-semibold'
                    : 'text-ink-muted hover:text-pine hover:bg-rice-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rice-border bg-white/70 hover:border-bronze text-xs sm:text-sm font-medium text-ink-muted hover:text-pine transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-bronze" />
            <span>{t.nav.langToggle}</span>
          </button>

          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-goji hover:bg-goji-dark text-white text-sm font-medium shadow-sm transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t.nav.bookCta}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 rounded-lg border border-rice-border text-pine hover:bg-rice-secondary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-rice-border bg-rice px-4 py-4 space-y-1 shadow-paper">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-pine-tint text-pine font-semibold'
                    : 'text-ink hover:bg-rice-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-goji hover:bg-goji-dark text-white text-base font-medium transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.nav.bookCta}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
