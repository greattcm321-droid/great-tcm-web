import React, { useMemo } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { KNOWLEDGE_ENTRIES } from '../data/cases';
import { SPECIALTIES, getSpecialtyById } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { KnowledgeEntryType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';

export const CasesPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Support both /cases/category/:categorySlug and legacy ?specialty=...
  const legacySpecialty = searchParams.get('specialty') || '';
  const activeCategorySlug = categorySlug || (legacySpecialty !== 'all' ? legacySpecialty : '');
  const activeSpecialty = activeCategorySlug ? getSpecialtyById(activeCategorySlug) : undefined;

  const typeParam = searchParams.get('type');
  const activeType: 'all' | KnowledgeEntryType =
    typeParam === 'case' || typeParam === 'article' ? typeParam : 'all';

  const pageTitle = activeSpecialty
    ? `${pick(activeSpecialty.title)}｜${t.cases.pageTitle} – 杞子中醫診所 Great TCM`
    : language === 'zh-HK'
      ? '病案與科普｜十大專科臨床紀錄與中醫專文 – 杞子中醫診所 Great TCM'
      : 'Cases & Insights｜Clinical Case Studies & TCM Articles – Great TCM';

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
    <div className="py-14 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Centered Header & Breadcrumb */}
        <header className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm">
            {language === 'zh-HK' ? '十大專科知識庫' : 'CLINICAL ARCHIVE & JOURNAL'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink tracking-wide">
            {activeSpecialty ? pick(activeSpecialty.title) : t.cases.pageTitle}
          </h1>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-xs text-ink-caption pt-1"
          >
            <Link to="/" className="hover:text-amberwarm transition-colors">
              {t.cases.breadcrumbHome}
            </Link>
            <span>›</span>
            {activeSpecialty ? (
              <>
                <Link to="/cases" className="hover:text-amberwarm transition-colors">
                  {t.cases.breadcrumbHub}
                </Link>
                <span>›</span>
                <span className="text-ink font-medium">{pick(activeSpecialty.title)}</span>
              </>
            ) : (
              <span className="text-ink font-medium">{t.cases.breadcrumbHub}</span>
            )}
          </nav>

          <p className="text-sm sm:text-base text-ink-muted leading-[1.8] pt-2">{pageDesc}</p>
        </header>

        {/* Dual-Layer Minimal Filter Bar */}
        <div className="border-y border-rice-border py-5 space-y-4">
          {/* Layer A: Type Switch (All | Case Studies | TCM Articles) */}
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
                      ? 'border-amberwarm text-ink font-medium'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-ink-caption">
              {language === 'zh-HK'
                ? `共 ${filteredEntries.length} 篇內容`
                : `${filteredEntries.length} entries`}
            </span>
          </div>

          {/* Layer B: 10 Specialties Horizontal Category Strip */}
          <div className="pt-3 border-t border-rice-border/70 flex items-center gap-6 overflow-x-auto whitespace-nowrap no-scrollbar">
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className={`py-2 text-xs sm:text-sm border-b-2 transition-colors shrink-0 min-h-[44px] ${
                !activeSpecialty
                  ? 'border-amberwarm text-ink font-medium'
                  : 'border-transparent text-ink-muted hover:text-ink'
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
                      ? 'border-amberwarm text-ink font-medium'
                      : 'border-transparent text-ink-muted hover:text-ink'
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
          <div className="py-16 text-center border-b border-rice-border space-y-4">
            <p className="text-sm text-ink-muted">{t.cases.emptyState}</p>
            <button
              type="button"
              onClick={() => navigate('/cases')}
              className="px-6 py-2.5 bg-ink text-rice text-sm tracking-wide min-h-[44px]"
            >
              {t.cases.allCategories}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pb-8 border-b border-rice-border">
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
                    {/* 16:10 Editorial Cover or Pure Typography Rice-Paper Cover */}
                    <Link
                      to={`/cases/${entry.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden border border-rice-border bg-rice-secondary mb-5"
                    >
                      {entry.coverImage ? (
                        <img
                          src={`${import.meta.env.BASE_URL}${entry.coverImage.replace(/^\//, '')}`}
                          alt={pick(entry.title)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-rice-secondary group-hover:bg-amberwarm-tint/40 transition-colors">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium tracking-[0.2em] text-amberwarm">
                              {specialtyIndex >= 0
                                ? String(specialtyIndex + 1).padStart(2, '0')
                                : '00'}
                            </span>
                            <span className="text-[11px] tracking-wider text-ink-caption">
                              {typeLabel}
                            </span>
                          </div>
                          <p className="font-serif text-base sm:text-lg font-medium text-ink leading-snug line-clamp-2">
                            {pick(entry.title)}
                          </p>
                          <div className="w-8 h-px bg-amberwarm/60" />
                        </div>
                      )}
                    </Link>

                    {/* Meta Tag */}
                    <p className="text-xs text-amberwarm tracking-wide mb-2">
                      {specialty ? pick(specialty.shortTitle) : ''} · {typeLabel}
                    </p>

                    {/* Title */}
                    <h2 className="font-serif text-lg sm:text-xl font-medium text-ink group-hover:text-amberwarm transition-colors leading-snug line-clamp-2 mb-2.5">
                      <Link to={`/cases/${entry.slug}`}>{pick(entry.title)}</Link>
                    </h2>

                    {/* 2-line Excerpt */}
                    <p className="text-sm text-ink-muted leading-[1.75] line-clamp-2">
                      {pick(entry.excerpt)}
                    </p>
                  </div>

                  {/* Author & Date */}
                  <div className="mt-4 pt-3 border-t border-rice-border/70 flex items-center justify-between text-xs text-ink-caption">
                    <span>{doctor ? pick(doctor.name) : ''}</span>
                    <span>{entry.publishedAt}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-center text-ink-caption">{t.common.disclaimerShort}</p>
      </div>
    </div>
  );
};
