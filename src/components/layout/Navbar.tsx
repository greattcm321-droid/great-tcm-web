import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinic';
import { useLanguage } from '../../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
  ];

  return (
    <header className="sticky top-0 z-40 bg-rice/95 backdrop-blur-sm border-b border-rice-border">
      <nav
        aria-label={language === 'zh-HK' ? '主導覽列' : 'Main Navigation'}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4"
      >
        {/* Left: Minimal Black Seal Logo + Clinic Name */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo-black.png`}
            alt={CLINIC_INFO.brandZh}
            className="h-8 sm:h-9 w-auto object-contain mix-blend-multiply"
          />
          <span className="font-serif text-base sm:text-lg font-medium text-ink tracking-wider">
            {language === 'zh-HK' ? CLINIC_INFO.brandZh : CLINIC_INFO.shortBrandEn}
          </span>
        </Link>

        {/* Center: 6 Minimal Editorial Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline py-1 text-sm tracking-wide transition-colors ${
                  isActive
                    ? 'text-ink font-medium'
                    : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Minimal Language Toggle + Charcoal Ink Booking CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="hidden lg:inline-flex items-center text-xs tracking-widest text-ink-muted hover:text-amberwarm transition-colors min-h-[44px] px-1"
          >
            <span className={language === 'en-US' ? 'text-ink font-medium' : ''}>EN</span>
            <span className="mx-1.5 text-rice-border">/</span>
            <span className={language === 'zh-HK' ? 'text-ink font-medium' : ''}>繁</span>
          </button>

          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2 sm:py-2.5 bg-ink hover:bg-amberwarm text-rice text-xs sm:text-sm tracking-wider transition-colors min-h-[40px] sm:min-h-[44px]"
          >
            {t.nav.bookCta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:text-amberwarm transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
          </button>
        </div>
      </nav>

      {/* Mobile Clean Rice-Paper Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-rice border-t border-rice-border px-6 py-8 flex flex-col justify-between overflow-y-auto">
          <div className="divide-y divide-rice-border border-b border-rice-border">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `min-h-[52px] flex items-center justify-between text-base tracking-wide transition-colors ${
                    isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-xs text-amberwarm">→</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-8 space-y-4">
            <button
              type="button"
              onClick={() => {
                toggleLanguage();
                setMobileOpen(false);
              }}
              className="w-full min-h-[44px] flex items-center justify-between px-1 text-sm tracking-widest text-ink-muted border-b border-rice-border"
            >
              <span>{language === 'zh-HK' ? '語言切換 Language' : 'Language 語言'}</span>
              <span className="text-ink font-medium">
                {language === 'zh-HK' ? '切換至 English' : '切換至 繁體中文'}
              </span>
            </button>
            <p className="text-xs text-ink-caption">
              {language === 'zh-HK' ? CLINIC_INFO.address.zh : CLINIC_INFO.address.en}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
