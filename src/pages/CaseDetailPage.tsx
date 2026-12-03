import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinic';
import { KNOWLEDGE_ENTRIES, getEntryBySlug } from '../data/cases';
import { getSpecialtyById } from '../data/specialties';
import { getDoctorById } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';

export const CaseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, pick } = useLanguage();

  const entry = slug ? getEntryBySlug(slug) : undefined;
  const specialty = entry ? getSpecialtyById(entry.categorySlug) : undefined;
  const doctor = entry ? getDoctorById(entry.doctorId) : undefined;

  const relatedEntries = entry
    ? KNOWLEDGE_ENTRIES.filter(
        (item) => item.categorySlug === entry.categorySlug && item.id !== entry.id
      ).slice(0, 3)
    : [];

  usePageMeta({
    title: entry
      ? `${pick(entry.seoTitle)}｜杞子中醫診所 Great TCM`
      : language === 'zh-HK'
        ? '醫道手記｜杞子中醫診所 Great TCM'
        : 'Journal｜Great TCM Clinic',
    description: entry ? pick(entry.seoDescription) : '',
    keywords: entry?.keywords,
    canonicalPath: entry ? `/cases/${entry.slug}` : '/cases',
    articleJsonLd: entry
      ? {
          headline: pick(entry.title),
          description: pick(entry.seoDescription),
          authorName: doctor ? pick(doctor.name) : CLINIC_INFO.brandZh,
          datePublished: entry.publishedAt,
          url: `${CLINIC_INFO.websiteUrl}/cases/${entry.slug}`,
          image: entry.coverImage
            ? `${CLINIC_INFO.websiteUrl}${entry.coverImage}`
            : undefined,
        }
      : undefined,
  });

  if (!entry) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-serif text-2xl font-medium text-ink">
          {language === 'zh-HK' ? '找不到該篇文章或病案紀錄' : 'Entry Not Found'}
        </h1>
        <Link
          to="/cases"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-rice text-sm min-h-[44px]"
        >
          ← {t.common.backToList}
        </Link>
      </div>
    );
  }

  const isCase = entry.type === 'case';
  const caseBlocks = isCase
    ? [
        {
          num: '01',
          label: language === 'zh-HK' ? '主訴背景' : 'Patient Profile & Chief Complaint',
          content: entry.content.patientProfile ? pick(entry.content.patientProfile) : '',
        },
        {
          num: '02',
          label: language === 'zh-HK' ? '中醫辨證' : 'TCM Pattern Differentiation',
          content: entry.content.tcmDiagnosis ? pick(entry.content.tcmDiagnosis) : '',
        },
        {
          num: '03',
          label: language === 'zh-HK' ? '調理方案' : 'Treatment Plan',
          content: entry.content.treatmentPlan ? pick(entry.content.treatmentPlan) : '',
        },
        {
          num: '04',
          label: language === 'zh-HK' ? '進度與醫囑' : 'Outcome, Advice & Disclaimer',
          content: entry.content.outcomeAndNote ? pick(entry.content.outcomeAndNote) : '',
        },
      ].filter((b) => b.content.length > 0)
    : [];

  return (
    <div className="py-14 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-ink-caption"
        >
          <Link to="/" className="hover:text-amberwarm transition-colors">
            {t.cases.breadcrumbHome}
          </Link>
          <span>›</span>
          <Link to="/cases" className="hover:text-amberwarm transition-colors">
            {t.cases.breadcrumbHub}
          </Link>
          {specialty && (
            <>
              <span>›</span>
              <Link
                to={`/cases/category/${specialty.slug}`}
                className="hover:text-amberwarm transition-colors"
              >
                {pick(specialty.title)}
              </Link>
            </>
          )}
          <span>›</span>
          <span className="text-ink line-clamp-1">{pick(entry.title)}</span>
        </nav>

        {/* Article / Case Header */}
        <header className="space-y-4 border-b border-rice-border pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {specialty && (
              <Link
                to={`/services?tab=${specialty.slug}`}
                className="text-amberwarm font-medium tracking-wider hover:underline"
              >
                {pick(specialty.title)}
              </Link>
            )}
            <span className="text-ink-caption">
              · {isCase ? t.cases.typeCase : t.cases.typeArticle}
            </span>
            {(entry.durationTag || entry.readingTime) && (
              <span className="text-ink-caption">
                · {entry.durationTag ? pick(entry.durationTag) : ''}
                {entry.readingTime ? pick(entry.readingTime) : ''}
              </span>
            )}
            <span className="text-ink-caption">· {entry.publishedAt}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-ink leading-[1.35]">
            {pick(entry.title)}
          </h1>

          <p className="text-sm sm:text-base text-ink-muted leading-[1.85]">
            {pick(entry.excerpt)}
          </p>

          {doctor && (
            <p className="text-xs text-ink-caption pt-1">
              {t.cases.authorBy}：{pick(doctor.name)}
            </p>
          )}
        </header>

        {/* Optional Cover Visual */}
        {entry.coverImage && (
          <div className="aspect-[16/9] w-full overflow-hidden border border-rice-border bg-rice-secondary">
            <img
              src={`${import.meta.env.BASE_URL}${entry.coverImage.replace(/^\//, '')}`}
              alt={pick(entry.title)}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Body Content: Structured Case vs Editorial Article */}
        {isCase ? (
          <div className="divide-y divide-rice-border border-b border-rice-border">
            {caseBlocks.map((block) => (
              <section
                key={block.num}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-4 space-y-1">
                  <span className="text-xs font-medium tracking-[0.2em] text-amberwarm">
                    {block.num}
                  </span>
                  <h2 className="font-serif text-lg sm:text-xl font-medium text-ink">
                    {block.label}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.85] whitespace-pre-line">
                    {block.content}
                  </p>
                </div>
              </section>
            ))}
          </div>
        ) : (
          <article className="max-w-3xl mx-auto space-y-8 border-b border-rice-border pb-10">
            {entry.content.intro && (
              <p className="text-base sm:text-[17px] text-ink leading-[1.85]">
                {pick(entry.content.intro)}
              </p>
            )}

            {entry.content.sections?.map((sec, idx) => (
              <section key={idx} className="space-y-3 pt-2">
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink tracking-wide">
                  {pick(sec.heading)}
                </h2>
                <p className="text-sm sm:text-base text-ink-muted leading-[1.85] whitespace-pre-line">
                  {pick(sec.body)}
                </p>
              </section>
            ))}

            {entry.content.keyTakeaway && (
              <blockquote className="border-l-2 border-amberwarm pl-5 py-2 bg-rice-secondary/70 font-serif text-base sm:text-lg text-ink leading-[1.8]">
                {pick(entry.content.keyTakeaway)}
              </blockquote>
            )}

            {entry.content.closingNote && (
              <p className="text-xs text-ink-caption leading-[1.8] pt-4 border-t border-rice-border">
                {pick(entry.content.closingNote)}
              </p>
            )}
          </article>
        )}

        {/* Attending Practitioner + WhatsApp Booking CTA */}
        {doctor && (
          <aside className="bg-rice-secondary border border-rice-border p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-amberwarm">
                  {t.common.attendingDoctor}
                </p>
                <h3 className="font-serif text-xl font-medium text-ink">{pick(doctor.name)}</h3>
                <p className="text-xs text-ink-caption">{pick(doctor.registration)}</p>
                <p className="text-sm text-ink-muted italic pt-1">{pick(doctor.philosophy)}</p>
              </div>

              <div className="flex flex-col sm:items-end gap-3 shrink-0">
                <a
                  href={buildBookingWhatsAppUrl({
                    language,
                    doctorName: pick(doctor.name),
                    specialtyName: specialty ? pick(specialty.title) : undefined,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-ink hover:bg-amberwarm text-rice text-sm tracking-wider transition-colors min-h-[44px]"
                >
                  {language === 'zh-HK' ? 'WhatsApp 預約諮詢' : 'WhatsApp Consultation'}
                </a>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center px-6 py-2.5 border border-rice-border hover:border-ink text-ink text-xs sm:text-sm transition-colors min-h-[44px]"
                >
                  {t.nav.bookCta}
                </Link>
              </div>
            </div>
          </aside>
        )}

        {/* Related Reading (Same Specialty, max 3) */}
        {relatedEntries.length > 0 && (
          <section className="pt-4 space-y-6">
            <div className="flex items-center justify-between border-b border-rice-border pb-4">
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
                {t.cases.relatedReading}
              </h2>
              {specialty && (
                <Link
                  to={`/cases/category/${specialty.slug}`}
                  className="text-xs sm:text-sm text-ink-muted hover:text-amberwarm transition-colors"
                >
                  {t.common.viewAll} →
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEntries.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/cases/${rel.slug}`}
                  className="group block border-t border-rice-border pt-4 space-y-2"
                >
                  <p className="text-xs text-amberwarm">
                    {rel.type === 'case' ? t.cases.typeCase : t.cases.typeArticle} · {rel.publishedAt}
                  </p>
                  <h3 className="font-serif text-base font-medium text-ink group-hover:text-amberwarm transition-colors leading-snug line-clamp-2">
                    {pick(rel.title)}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                    {pick(rel.excerpt)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
