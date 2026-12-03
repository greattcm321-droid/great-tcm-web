import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinic';
import { SPECIALTIES } from '../../data/specialties';
import { useLanguage } from '../../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t, pick } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCasesOpen, setMobileCasesOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isCasesActive = pathname.startsWith('/cases');

  useEffect(() => {
    setDesktopDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const beforeCasesLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
  ];

  const afterCasesLinks = [
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
  ];

  return (
    <header className="sticky top-0 z-40 bg-rice/95 backdrop-blur-sm border-b border-rice-border">
      <nav
        aria-label={language === 'zh-HK' ? '主導覽列' : 'Main Navigation'}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3"
      >
        {/* Left: Minimal Black Seal Logo + Clinic Name */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 shrink-0 group"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo-black.png`}
            alt={CLINIC_INFO.brandZh}
            className="h-8 sm:h-9 w-auto object-contain mix-blend-multiply"
          />
          <span className="font-serif text-base xl:text-lg font-medium text-ink tracking-wide whitespace-nowrap">
            {language === 'zh-HK' ? CLINIC_INFO.brandZh : CLINIC_INFO.shortBrandEn}
          </span>
        </Link>

        {/* Center: 7 Single-Row Editorial Items (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          {beforeCasesLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline py-1 text-[13px] xl:text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* Cases & Insights with Minimal Hover / Click Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <div className="flex items-center gap-0.5">
              <NavLink
                to="/cases"
                className={`nav-underline py-1 text-[13px] xl:text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isCasesActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t.nav.cases}
              </NavLink>
              <button
                type="button"
                aria-expanded={desktopDropdownOpen}
                aria-label={
                  language === 'zh-HK'
                    ? '展開病案與科普專科分類'
                    : 'Toggle cases specialty menu'
                }
                onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                className="p-1 text-ink-muted hover:text-ink transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    desktopDropdownOpen ? 'rotate-180 text-amberwarm' : ''
                  }`}
                />
              </button>
            </div>

            {desktopDropdownOpen && (
              <div className="absolute left-0 top-full pt-3 z-50 w-72">
                <div className="bg-rice border border-rice-border shadow-sm py-2">
                  <Link
                    to="/cases"
                    onClick={() => setDesktopDropdownOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs tracking-wider font-medium text-ink hover:bg-rice-secondary hover:text-amberwarm border-b border-rice-border transition-colors"
                  >
                    <span>
                      {language === 'zh-HK' ? '全部病案與科普文章' : 'All Cases & Articles'}
                    </span>
                    <span className="text-amberwarm">→</span>
                  </Link>

                  <div className="py-1 max-h-[65vh] overflow-y-auto">
                    {SPECIALTIES.map((sp, idx) => (
                      <Link
                        key={sp.id}
                        to={`/cases/category/${sp.slug}`}
                        onClick={() => setDesktopDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs text-ink-muted hover:bg-rice-secondary hover:text-ink transition-colors"
                      >
                        <span className="text-[11px] font-medium text-amberwarm w-5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{pick(sp.title)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {afterCasesLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline py-1 text-[13px] xl:text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Minimal Language Toggle + Charcoal Ink Booking CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="hidden lg:inline-flex items-center text-xs tracking-widest text-ink-muted hover:text-amberwarm transition-colors min-h-[44px] px-1 whitespace-nowrap"
          >
            <span className={language === 'en-US' ? 'text-ink font-medium' : ''}>EN</span>
            <span className="mx-1.5 text-rice-border">/</span>
            <span className={language === 'zh-HK' ? 'text-ink font-medium' : ''}>繁</span>
          </button>

          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 xl:px-5 py-2 sm:py-2.5 bg-ink hover:bg-amberwarm text-rice text-xs sm:text-[13px] xl:text-sm tracking-wider transition-colors min-h-[40px] sm:min-h-[44px] whitespace-nowrap"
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
            {mobileOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Clean Rice-Paper Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-rice border-t border-rice-border px-6 py-8 flex flex-col justify-between overflow-y-auto">
          <div className="divide-y divide-rice-border border-b border-rice-border">
            {beforeCasesLinks.map((item) => (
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

            {/* Collapsible Cases & Insights Submenu */}
            <div className="py-1">
              <div className="flex items-center justify-between min-h-[50px]">
                <NavLink
                  to="/cases"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 py-2 text-base tracking-wide transition-colors ${
                    isCasesActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.nav.cases}
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileCasesOpen((prev) => !prev)}
                  aria-expanded={mobileCasesOpen}
                  aria-label={
                    language === 'zh-HK' ? '展開專科分類' : 'Toggle specialty submenu'
                  }
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-amberwarm text-lg"
                >
                  {mobileCasesOpen ? '−' : '+'}
                </button>
              </div>

              {mobileCasesOpen && (
                <div className="pb-3 pl-3 border-l border-rice-border space-y-0.5">
                  <Link
                    to="/cases"
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] flex items-center text-sm font-medium text-ink hover:text-amberwarm"
                  >
                    {language === 'zh-HK' ? '全部文章與病案' : 'All Cases & Articles'}
                  </Link>
                  {SPECIALTIES.map((sp, idx) => (
                    <Link
                      key={sp.id}
                      to={`/cases/category/${sp.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[44px] flex items-center gap-2 text-sm text-ink-muted hover:text-ink"
                    >
                      <span className="text-xs text-amberwarm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{pick(sp.title)}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {afterCasesLinks.map((item) => (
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
