import React, { useMemo } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { KNOWLEDGE_ENTRIES } from '../data/cases';
import {
  SPECIALTIES,
  formatSpecialtyNumeral,
  getSpecialtyById,
} from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { KnowledgeEntryType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';

export const CasesPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const legacySpecialty = searchParams.get('specialty') || '';
  const activeCategorySlug = categorySlug || (legacySpecialty !== 'all' ? legacySpecialty : '');
  const activeSpecialty = activeCategorySlug ? getSpecialtyById(activeCategorySlug) : undefined;

  const typeParam = searchParams.get('type');
  const activeType: 'all' | KnowledgeEntryType =
    typeParam === 'case' || typeParam === 'article' ? typeParam : 'all';

  const pageTitle = activeSpecialty
    ? `${pick(activeSpecialty.title)}｜${t.cases.pageTitle} – 杞子中醫診所 Great TCM`
    : language === 'zh-HK'
      ? '醫道手記｜十大專科臨床紀錄與中醫專文 – 杞子中醫診所 Great TCM'
      : 'Journal｜Clinical Case Studies & TCM Articles – Great TCM';

  const pageDesc = activeSpecialty
    ? pick(activeSpecialty.summary)
    : t.cases.pageSubtitle;

  usePageMeta({
    title: pageTitle,
    description: pageDesc,
    canonicalPath: activeSpecialty ? `/cases/category/${activeSpecialty.slug}` : '/cases',
  });

  const filteredEntries = useMemo(() => {
    return KNOWLEDGE_ENTRIES.filter((entry) => {
      const matchCategory = !activeSpecialty || entry.categorySlug === activeSpecialty.slug;
      const matchType = activeType === 'all' || entry.type === activeType;
      return matchCategory && matchType;
    });
  }, [activeSpecialty, activeType]);

  const handleSelectType = (nextType: 'all' | KnowledgeEntryType) => {
    const next = new URLSearchParams(searchParams);
    if (nextType === 'all') {
      next.delete('type');
    } else {
      next.set('type', nextType);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSelectCategory = (slug: string | null) => {
    const querySuffix = activeType !== 'all' ? `?type=${activeType}` : '';
    if (!slug) {
      navigate(`/cases${querySuffix}`);
      return;
    }
    navigate(`/cases/category/${slug}${querySuffix}`);
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Centered Header & Breadcrumb */}
        <header className="max-w-3xl mx-auto text-center space-y-4">
          <div className="flex justify-center">
            <p className="section-label">
              {language === 'zh-HK' ? '十大專科知識庫' : 'CLINICAL ARCHIVE & JOURNAL'}
            </p>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-sumi tracking-[0.14em]">
            {activeSpecialty ? pick(activeSpecialty.title) : t.cases.pageTitle}
          </h1>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-xs text-sumi-caption pt-1"
          >
            <Link to="/" className="hover:text-persimmon transition-colors">
              {t.cases.breadcrumbHome}
            </Link>
            <span>›</span>
            {activeSpecialty ? (
              <>
                <Link to="/cases" className="hover:text-persimmon transition-colors">
                  {t.cases.breadcrumbHub}
                </Link>
                <span>›</span>
                <span className="text-sumi font-medium">{pick(activeSpecialty.title)}</span>
              </>
            ) : (
              <span className="text-sumi font-medium">{t.cases.breadcrumbHub}</span>
            )}
          </nav>

          <p className="text-sm sm:text-base text-sumi-stone leading-[1.95] pt-2">{pageDesc}</p>
        </header>

        {/* Dual-Layer Minimal Filter Bar */}
        <div className="border-y border-hairline py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {[
                { id: 'all' as const, label: t.cases.typeAll },
                { id: 'case' as const, label: t.cases.typeCase },
                { id: 'article' as const, label: t.cases.typeArticle },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectType(item.id)}
                  className={`py-1.5 text-xs sm:text-sm tracking-wide border-b-2 transition-colors min-h-[40px] ${
                    activeType === item.id
                      ? 'border-persimmon text-sumi font-medium'
                      : 'border-transparent text-sumi-stone hover:text-sumi'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-sumi-caption">
              {language === 'zh-HK'
                ? `共 ${filteredEntries.length} 篇內容`
                : `${filteredEntries.length} entries`}
            </span>
          </div>

          <div className="pt-3 border-t border-hairline flex items-center gap-6 overflow-x-auto whitespace-nowrap no-scrollbar">
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className={`py-2 text-xs sm:text-sm border-b-2 transition-colors shrink-0 min-h-[44px] ${
                !activeSpecialty
                  ? 'border-persimmon text-sumi font-medium'
                  : 'border-transparent text-sumi-stone hover:text-sumi'
              }`}
            >
              {t.cases.allCategories}
            </button>
            {SPECIALTIES.map((sp) => {
              const selected = activeSpecialty?.slug === sp.slug;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => handleSelectCategory(sp.slug)}
                  className={`py-2 text-xs sm:text-sm border-b-2 transition-colors shrink-0 min-h-[44px] ${
                    selected
                      ? 'border-persimmon text-sumi font-medium'
                      : 'border-transparent text-sumi-stone hover:text-sumi'
                  }`}
                >
                  {pick(sp.shortTitle)}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Editorial Article Grid */}
        {filteredEntries.length === 0 ? (
          <div className="py-16 text-center border-b border-hairline space-y-4">
            <p className="text-sm text-sumi-stone">{t.cases.emptyState}</p>
            <button
              type="button"
              onClick={() => navigate('/cases')}
              className="px-6 py-2.5 bg-roast text-sumi-light text-sm tracking-wide min-h-[44px]"
            >
              {t.cases.allCategories}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pb-8 border-b border-hairline">
            {filteredEntries.map((entry) => {
              const specialtyIndex = SPECIALTIES.findIndex(
                (s) => s.slug === entry.categorySlug
              );
              const specialty = specialtyIndex >= 0 ? SPECIALTIES[specialtyIndex] : undefined;
              const doctor = DOCTORS.find((d) => d.id === entry.doctorId);
              const typeLabel =
                entry.type === 'case' ? t.cases.typeCase : t.cases.typeArticle;

              return (
                <article key={entry.id} className="group flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/cases/${entry.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden border border-hairline bg-clay mb-5 rounded-none"
                    >
                      {entry.coverImage ? (
                        <img
                          src={`${import.meta.env.BASE_URL}${entry.coverImage.replace(/^\//, '')}`}
                          alt={pick(entry.title)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="relative w-full h-full p-6 flex items-center justify-center bg-clay group-hover:bg-persimmon-tint/45 transition-colors">
                          {/* Inset fine print border */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-3 border border-timber/20"
                          />
                          {/* Top-Right Specialty Kanji Numeral */}
                          <span className="absolute top-5 right-6 font-serif text-xs font-medium tracking-[0.2em] text-persimmon">
                            {specialtyIndex >= 0
                              ? formatSpecialtyNumeral(specialtyIndex, language)
                              : '壹'}
                          </span>
                          {/* Center: Specialty Name Only (zero duplicate long title) */}
                          <span className="font-serif text-lg sm:text-xl font-medium tracking-[0.28em] text-sumi text-center px-4">
                            {specialty ? pick(specialty.shortTitle) : t.cases.pageTitle}
                          </span>
                          {/* Bottom-Left Journal Sub-Label */}
                          <span className="absolute bottom-5 left-6 text-[11px] tracking-[0.14em] text-sumi-stone">
                            {t.cases.pageTitle} ─ {typeLabel}
                          </span>
                        </div>
                      )}
                    </Link>

                    <p className="text-xs text-persimmon tracking-wide mb-2">
                      {specialty ? pick(specialty.shortTitle) : ''} · {typeLabel}
                    </p>

                    <h2 className="font-serif text-lg sm:text-xl font-medium text-sumi group-hover:text-persimmon transition-colors leading-snug line-clamp-2 mb-2.5">
                      <Link to={`/cases/${entry.slug}`}>{pick(entry.title)}</Link>
                    </h2>

                    <p className="text-sm text-sumi-stone leading-[1.8] line-clamp-2">
                      {pick(entry.excerpt)}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between text-xs text-sumi-caption">
                    <span>{doctor ? pick(doctor.name) : ''}</span>
                    <span>{entry.publishedAt}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-center text-sumi-caption">{t.common.disclaimerShort}</p>
      </div>
    </div>
  );
};
