import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinic';
import { SPECIALTIES, formatSpecialtyNumeral } from '../../data/specialties';
import { useLanguage } from '../../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t, pick } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCasesOpen, setMobileCasesOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = pathname === '/';
  const isCasesActive = pathname.startsWith('/cases');
  const isTransparentTop = isHome && !isScrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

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

  const primaryLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/team', label: t.nav.team },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/quiz', label: t.nav.quiz },
    { to: '/shop', label: t.nav.shop },
  ];

  const headerPosition = isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0';
  const headerTone = isTransparentTop
    ? 'bg-transparent border-b border-transparent text-washi'
    : 'bg-[rgba(246,242,234,0.94)] backdrop-blur-md border-b border-[rgba(138,117,96,0.25)] text-sumi';

  return (
    <header className={`${headerPosition} z-40 transition-all duration-500 ${headerTone}`}>
      <nav
        aria-label={language === 'zh-HK' ? '主導覽列' : 'Main Navigation'}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3"
      >
        {/* Left: Seal Logo (adapts cleanly over dark Hero vs light Washi) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo-black.png`}
            alt={CLINIC_INFO.brandZh}
            className={`h-8 sm:h-9 w-auto object-contain transition-all duration-500 ${
              isTransparentTop ? 'invert brightness-200 mix-blend-screen' : 'mix-blend-multiply'
            }`}
          />
          <span
            className={`font-serif text-base xl:text-lg font-medium tracking-[0.14em] whitespace-nowrap transition-colors ${
              isTransparentTop ? 'text-washi' : 'text-sumi'
            }`}
          >
            {language === 'zh-HK' ? CLINIC_INFO.brandZh : CLINIC_INFO.shortBrandEn}
          </span>
        </Link>

        {/* Center: 6 Uniform Links + Journal (7th rightmost item with right-aligned dropdown) */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline py-1 text-[13px] xl:text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isTransparentTop
                    ? isActive
                      ? 'text-washi font-medium'
                      : 'text-washi/85 hover:text-washi'
                    : isActive
                      ? 'text-sumi font-medium'
                      : 'text-sumi-stone hover:text-sumi'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* 7th Item: Journal (/cases) with Right-Aligned Minimal Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <div className="inline-flex items-center gap-1">
              <NavLink
                to="/cases"
                className={`nav-underline py-1 text-[13px] xl:text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isTransparentTop
                    ? isCasesActive
                      ? 'text-washi font-medium'
                      : 'text-washi/85 hover:text-washi'
                    : isCasesActive
                      ? 'text-sumi font-medium'
                      : 'text-sumi-stone hover:text-sumi'
                }`}
              >
                {t.nav.cases}
              </NavLink>
              <button
                type="button"
                aria-expanded={desktopDropdownOpen}
                aria-label={
                  language === 'zh-HK' ? '展開醫道手記專科分類' : 'Toggle journal specialty menu'
                }
                onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                className={`p-0.5 transition-colors ${
                  isTransparentTop
                    ? 'text-washi/80 hover:text-washi'
                    : 'text-sumi-stone hover:text-sumi'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    desktopDropdownOpen ? 'rotate-180 text-persimmon' : ''
                  }`}
                />
              </button>
            </div>

            {desktopDropdownOpen && (
              <div className="absolute right-0 top-full pt-3 z-50 w-64 xl:w-72">
                <div className="bg-washi border border-hairline shadow-sm py-2 text-sumi">
                  <Link
                    to="/cases"
                    onClick={() => setDesktopDropdownOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs tracking-wider font-medium text-sumi hover:bg-clay hover:text-persimmon border-b border-hairline transition-colors"
                  >
                    <span>{language === 'zh-HK' ? '瀏覽全部文章' : 'All Articles'}</span>
                    <span className="text-persimmon">→</span>
                  </Link>

                  <div className="py-1 max-h-[65vh] overflow-y-auto">
                    {SPECIALTIES.map((sp, idx) => (
                      <Link
                        key={sp.id}
                        to={`/cases/category/${sp.slug}`}
                        onClick={() => setDesktopDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs text-sumi-stone hover:bg-clay hover:text-sumi transition-colors"
                      >
                        <span className="text-[11px] font-medium text-persimmon w-5 shrink-0">
                          {formatSpecialtyNumeral(idx, language)}
                        </span>
                        <span className="truncate">{pick(sp.title)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Minimal Language Toggle + Booking CTA + Mobile 目録 Button */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className={`hidden lg:inline-flex items-center text-xs tracking-widest transition-colors min-h-[44px] px-1 whitespace-nowrap ${
              isTransparentTop
                ? 'text-sumi-light/80 hover:text-washi'
                : 'text-sumi-stone hover:text-persimmon'
            }`}
          >
            <span
              className={
                language === 'en-US'
                  ? isTransparentTop
                    ? 'text-washi font-medium'
                    : 'text-sumi font-medium'
                  : ''
              }
            >
              EN
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            <span
              className={
                language === 'zh-HK'
                  ? isTransparentTop
                    ? 'text-washi font-medium'
                    : 'text-sumi font-medium'
                  : ''
              }
            >
              繁
            </span>
          </button>

          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className={`inline-flex items-center justify-center px-3 sm:px-4 xl:px-5 py-2 sm:py-2.5 text-xs sm:text-[13px] xl:text-sm tracking-[0.14em] transition-colors min-h-[40px] sm:min-h-[44px] whitespace-nowrap ${
              isTransparentTop
                ? 'border border-washi/75 text-washi hover:bg-persimmon hover:border-persimmon'
                : 'bg-roast hover:bg-persimmon text-sumi-light'
            }`}
          >
            <span className="sm:hidden">{language === 'zh-HK' ? '預約' : 'Book'}</span>
            <span className="hidden sm:inline">{t.nav.bookCta}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center px-3 min-h-[40px] text-xs tracking-[0.2em] border transition-colors ${
              isTransparentTop
                ? 'border-washi/65 text-washi hover:border-washi'
                : 'border-timber/45 text-sumi hover:border-sumi'
            }`}
          >
            {language === 'zh-HK' ? '目録' : 'MENU'}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Roasted-Tea (#2F2620) Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-roast text-sumi-light flex flex-col justify-between px-6 py-4 overflow-y-auto">
          <div>
            {/* Top Drawer Header */}
            <div className="h-12 flex items-center justify-between pb-4 border-b border-[rgba(234,228,218,0.18)]">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/logo-black.png`}
                  alt={CLINIC_INFO.brandZh}
                  className="h-8 w-auto object-contain invert brightness-200 mix-blend-screen"
                />
                <span className="font-serif text-base tracking-[0.14em] text-washi">
                  {language === 'zh-HK' ? CLINIC_INFO.brandZh : CLINIC_INFO.shortBrandEn}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="px-3 min-h-[44px] text-xs tracking-[0.2em] border border-[rgba(234,228,218,0.35)] text-sumi-light hover:border-persimmon transition-colors"
              >
                {language === 'zh-HK' ? '關閉' : 'CLOSE'}
              </button>
            </div>

            {/* Links List */}
            <div className="mt-4 divide-y divide-[rgba(234,228,218,0.15)] border-b border-[rgba(234,228,218,0.15)]">
              {primaryLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `min-h-[52px] flex items-center justify-between text-base tracking-[0.16em] font-serif transition-colors ${
                      isActive ? 'text-persimmon' : 'text-sumi-light hover:text-persimmon'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-persimmon">→</span>
                </NavLink>
              ))}

              {/* 7th Item (Bottom): Collapsible Journal Submenu */}
              <div className="py-1">
                <div className="flex items-center justify-between min-h-[50px]">
                  <NavLink
                    to="/cases"
                    onClick={() => setMobileOpen(false)}
                    className={`flex-1 py-2 text-base tracking-[0.16em] font-serif transition-colors ${
                      isCasesActive ? 'text-persimmon' : 'text-sumi-light hover:text-persimmon'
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
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-persimmon text-lg"
                  >
                    {mobileCasesOpen ? '−' : '+'}
                  </button>
                </div>

                {mobileCasesOpen && (
                  <div className="pb-3 pl-3 border-l border-[rgba(234,228,218,0.2)] space-y-0.5">
                    <Link
                      to="/cases"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[44px] flex items-center text-sm text-washi hover:text-persimmon"
                    >
                      {language === 'zh-HK' ? '瀏覽全部文章' : 'All Articles'}
                    </Link>
                    {SPECIALTIES.map((sp, idx) => (
                      <Link
                        key={sp.id}
                        to={`/cases/category/${sp.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="min-h-[44px] flex items-center gap-2.5 text-sm text-sumi-light/80 hover:text-washi"
                      >
                        <span className="text-xs text-persimmon">
                          {formatSpecialtyNumeral(idx, language)}
                        </span>
                        <span>{pick(sp.title)}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-8 pb-4 space-y-5">
            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] flex items-center justify-center border border-[rgba(234,228,218,0.4)] text-sm tracking-[0.2em] text-washi hover:bg-persimmon hover:border-persimmon transition-colors"
            >
              {t.nav.bookCta}
            </Link>

            <button
              type="button"
              onClick={() => {
                toggleLanguage();
                setMobileOpen(false);
              }}
              className="w-full min-h-[44px] flex items-center justify-between px-1 text-xs tracking-widest text-sumi-light/75 border-b border-[rgba(234,228,218,0.18)]"
            >
              <span>{language === 'zh-HK' ? '語言切換 Language' : 'Language 語言'}</span>
              <span className="text-washi font-medium">
                {language === 'zh-HK' ? '切換至 English' : '切換至 繁體中文'}
              </span>
            </button>

            <p className="text-xs text-sumi-light/60 tracking-wide">
              {language === 'zh-HK' ? CLINIC_INFO.address.zh : CLINIC_INFO.address.en}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
