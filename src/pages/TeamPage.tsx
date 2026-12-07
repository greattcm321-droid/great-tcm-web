import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DOCTORS } from '../data/doctors';
import { CLINICAL_CASES } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const TeamPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    lau: true,
    wong: false,
  });

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '醫師團隊｜劉毅聰、黃歷恒香港註冊中醫師 – 杞子中醫診所 Great TCM'
        : 'Practitioners｜Dr. Lau Ngai Chung & Dr. Wong Lik Hang – Great TCM',
    description:
      language === 'zh-HK'
        ? '認識杞子中醫診所香港註冊中醫師團隊：創辦人及主診註冊中醫師劉毅聰醫師與黃歷恒醫師，均畢業於香港大學中醫學院。'
        : 'Meet our HKU-trained Registered Chinese Medicine Practitioners at Great TCM Clinic in Sheung Wan.',
    canonicalPath: '/team',
    includePhysicianJsonLd: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '香港註冊全科醫師' : 'REGISTERED PRACTITIONERS'}
          title={t.home.teamTitle}
          subtitle={
            language === 'zh-HK'
              ? '每位醫師均具備香港大學中醫學訓練背景，堅持沉著細心的望聞問切，點選展開各醫師詳細履歷與主治方向。'
              : 'HKU-trained Registered CMPs committed to unhurried, individualized consultations. Expand each row for credentials and clinical focus.'
          }
        />

        {/* Minimal Hairline Accordion List */}
        <div className="divide-y divide-hairline border-y border-hairline">
          {DOCTORS.map((doc) => {
            const isOpen = Boolean(expandedIds[doc.id]);
            const docCases = CLINICAL_CASES.filter((c) => c.doctorId === doc.id).slice(0, 4);

            return (
              <section key={doc.id} id={`doctor-${doc.id}`} className="py-8 sm:py-10">
                {/* Collapsed Summary Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(doc.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-5 group"
                >
                  <div className="flex items-start sm:items-center gap-5">
                    {/* Reserved portrait / Reishi Ochre Chinese surname seal container */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 border border-reishi text-reishi flex items-center justify-center font-serif text-2xl font-medium bg-washi">
                      {doc.id === 'lau' ? '劉' : '黃'}
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h2 className="font-serif text-xl sm:text-2xl font-medium text-sumi group-hover:text-persimmon transition-colors">
                          {pick(doc.name)}
                        </h2>
                        <span className="text-xs text-persimmon tracking-wide">
                          {pick(doc.title)}
                        </span>
                      </div>
                      <p className="text-sm text-sumi-stone pt-1">
                        {doc.specialties
                          .slice(0, 3)
                          .map((sp) => pick(sp))
                          .join(' · ')}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-wider text-sumi-stone group-hover:text-sumi shrink-0 min-h-[44px] self-start sm:self-center">
                    <span>
                      {isOpen
                        ? language === 'zh-HK'
                          ? '收合'
                          : 'Collapse'
                        : language === 'zh-HK'
                          ? '展開詳情'
                          : 'Expand'}
                    </span>
                    <span className="text-base text-persimmon font-light">
                      {isOpen ? '−' : '+'}
                    </span>
                  </span>
                </button>

                {/* Smoothly Expanding Details */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-0 sm:pl-[84px] space-y-7 pt-2">
                      <blockquote className="border-l border-timber pl-5 py-1 font-serif text-base sm:text-lg text-sumi leading-[1.95] tracking-[0.06em]">
                        {pick(doc.philosophy)}
                      </blockquote>

                      <p className="text-sm sm:text-base text-sumi-stone leading-[1.95] tracking-[0.04em]">
                        {pick(doc.bio)}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-hairline">
                        <div className="space-y-3">
                          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-sumi-caption">
                            {language === 'zh-HK' ? '學歷及專業資格' : 'Education & Credentials'}
                          </h3>
                          <ul className="space-y-2 text-sm text-sumi">
                            {doc.education.map((edu, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1 h-1 rounded-full bg-persimmon shrink-0 mt-2.5" />
                                <span>{pick(edu)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-3">
                          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-sumi-caption">
                            {language === 'zh-HK' ? '重點診療領域' : 'Clinical Focus'}
                          </h3>
                          <ul className="space-y-2 text-sm text-sumi">
                            {doc.specialties.map((sp, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1 h-1 rounded-full bg-persimmon shrink-0 mt-2.5" />
                                <span>{pick(sp)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {docCases.length > 0 && (
                        <div className="pt-4 border-t border-hairline space-y-3">
                          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sumi-caption">
                            {language === 'zh-HK' ? '主理醫道手記' : 'Authored Journal Entries'}
                          </p>
                          <div className="divide-y divide-hairline border-y border-hairline">
                            {docCases.map((c) => (
                              <Link
                                key={c.id}
                                to={`/cases/${c.slug}`}
                                className="group/item py-3 flex items-center justify-between gap-4 text-sm text-sumi hover:text-persimmon transition-colors"
                              >
                                <span className="leading-snug">{pick(c.title)}</span>
                                <span className="text-persimmon shrink-0 group-hover/item:translate-x-1 transition-transform">
                                  →
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-2">
                        <a
                          href={buildBookingWhatsAppUrl({
                            language,
                            doctorName: pick(doc.name),
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-sm tracking-[0.14em] transition-colors min-h-[44px]"
                        >
                          {language === 'zh-HK'
                            ? `WhatsApp 預約${doc.id === 'lau' ? '劉' : '黃'}醫師`
                            : `Book ${doc.id === 'lau' ? 'Dr. Lau' : 'Dr. Wong'} via WhatsApp`}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
