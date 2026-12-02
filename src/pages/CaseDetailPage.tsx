import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarCheck, MessageCircle, Stethoscope } from 'lucide-react';
import { getCaseBySlug } from '../data/cases';
import { getSpecialtyById } from '../data/specialties';
import { getDoctorById } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';

export const CaseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, pick } = useLanguage();
  const caseItem = slug ? getCaseBySlug(slug) : undefined;
  const specialty = caseItem ? getSpecialtyById(caseItem.specialtyId) : undefined;
  const doctor = caseItem ? getDoctorById(caseItem.doctorId) : undefined;

  useSEO({
    title: caseItem
      ? `${pick(caseItem.title)}｜杞子中醫診所 Great TCM`
      : '病案詳情｜杞子中醫診所 Great TCM',
    description: caseItem ? pick(caseItem.subtitle) : '',
  });

  if (!caseItem) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-pine">
          {language === 'zh-HK' ? '找不到該篇病案紀錄' : 'Case Study Not Found'}
        </h1>
        <Link
          to="/cases"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pine text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.backToList}</span>
        </Link>
      </div>
    );
  }

  const blocks = [
    {
      num: '01',
      label: language === 'zh-HK' ? '主訴背景' : 'Patient Profile & Chief Complaint',
      content: pick(caseItem.patientProfile),
    },
    {
      num: '02',
      label: language === 'zh-HK' ? '中醫辨證' : 'TCM Pattern Differentiation',
      content: pick(caseItem.tcmDiagnosis),
    },
    {
      num: '03',
      label: language === 'zh-HK' ? '調理方案' : 'Treatment Plan',
      content: pick(caseItem.treatmentPlan),
    },
    {
      num: '04',
      label: language === 'zh-HK' ? '進度與醫囑' : 'Outcome, Advice & Disclaimer',
      content: pick(caseItem.outcomeAndNote),
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/cases"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-pine hover:text-goji transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.backToList}</span>
        </Link>

        <header className="space-y-4 border-b border-rice-border pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {specialty && (
              <Link
                to={`/services#${specialty.slug}`}
                className="px-3 py-1 rounded-full bg-pine-tint text-pine font-semibold hover:bg-pine hover:text-white transition-colors"
              >
                {pick(specialty.title)}
              </Link>
            )}
            <span className="px-3 py-1 rounded-full bg-bronze-tint text-ink-muted">
              {pick(caseItem.durationTag)}
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-pine leading-snug">
            {pick(caseItem.title)}
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">{pick(caseItem.subtitle)}</p>
        </header>

        {/* 4 Clinical Blocks */}
        <div className="space-y-5">
          {blocks.map((block) => (
            <section
              key={block.num}
              className="bg-white/90 border border-rice-border rounded-2xl p-6 sm:p-7 shadow-paper"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="px-2 py-0.5 rounded bg-pine text-white text-xs font-bold">
                  {block.num}
                </span>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-pine">{block.label}</h2>
              </div>
              <p className="text-sm sm:text-[15px] text-ink leading-relaxed whitespace-pre-line">
                {block.content}
              </p>
            </section>
          ))}
        </div>

        {/* Attending Practitioner + Booking CTA */}
        {doctor && (
          <aside className="bg-rice-secondary border border-rice-border rounded-3xl p-6 sm:p-8 neo-corner-frame">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-goji">
                  <Stethoscope className="w-4 h-4" />
                  <span>{t.common.attendingDoctor}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-pine">{pick(doctor.name)}</h3>
                <p className="text-xs sm:text-sm text-ink-muted">{pick(doctor.registration)}</p>
                <p className="text-xs sm:text-sm text-ink-muted italic">{pick(doctor.philosophy)}</p>
              </div>

              <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                <a
                  href={buildBookingWhatsAppUrl({
                    language,
                    doctorName: pick(doctor.name),
                    specialtyName: specialty ? pick(specialty.title) : undefined,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.common.whatsappBook}</span>
                </a>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl border border-pine text-pine hover:bg-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>{t.nav.bookCta}</span>
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
