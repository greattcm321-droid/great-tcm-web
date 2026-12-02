import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CLINICAL_CASES } from '../data/cases';
import { SPECIALTIES } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { SectionHeader } from '../components/ui/SectionHeader';

export const CasesPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSpecialty = searchParams.get('specialty') || 'all';
  const selectedDoctor = searchParams.get('doctor') || 'all';

  useSEO({
    title:
      language === 'zh-HK'
        ? '臨床病案分享｜針灸痛症・濕疹・婦科・失眠實錄 – 杞子中醫診所'
        : 'Clinical Case Studies｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '閱讀杞子中醫診所真實臨床辨證紀錄：網球肘針灸、成人濕疹祛濕、痛經四期調理及高壓失眠治療方案。'
        : 'Read documented TCM clinical case studies on tennis elbow, eczema, menstrual cramps, and insomnia.',
  });

  const filteredCases = useMemo(() => {
    return CLINICAL_CASES.filter((c) => {
      const matchSp = selectedSpecialty === 'all' || c.specialtyId === selectedSpecialty;
      const matchDoc = selectedDoctor === 'all' || c.doctorId === selectedDoctor;
      return matchSp && matchDoc;
    });
  }, [selectedSpecialty, selectedDoctor]);

  const updateFilter = (key: 'specialty' | 'doctor', val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === 'all') {
      next.delete(key);
    } else {
      next.set(key, val);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="py-14 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '臨床筆記與辨證思考' : 'CLINICAL CASE ARCHIVE'}
          title={language === 'zh-HK' ? '中醫病案分享' : 'Clinical Case Studies'}
          subtitle={
            language === 'zh-HK'
              ? '每宗個案均按「主訴背景 → 中醫辨證 → 調理方案 → 進度與醫囑」結構記錄，協助你了解實際診療邏輯。'
              : 'Structured into Patient Profile, TCM Differentiation, Treatment Plan, and Clinical Outcome so you know what to expect.'
          }
        />

        {/* Hairline Filters */}
        <div className="border-y border-rice-border py-5 space-y-4">
          <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap no-scrollbar">
            <span className="text-xs uppercase tracking-[0.16em] text-ink-caption shrink-0">
              {language === 'zh-HK' ? '專科' : 'Specialty'}
            </span>
            <button
              type="button"
              onClick={() => updateFilter('specialty', 'all')}
              className={`py-1.5 text-xs sm:text-sm border-b-2 transition-colors shrink-0 ${
                selectedSpecialty === 'all'
                  ? 'border-amberwarm text-ink font-medium'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {t.common.allFilter}
            </button>
            {SPECIALTIES.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => updateFilter('specialty', sp.id)}
                className={`py-1.5 text-xs sm:text-sm border-b-2 transition-colors shrink-0 ${
                  selectedSpecialty === sp.id
                    ? 'border-amberwarm text-ink font-medium'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {pick(sp.shortTitle)}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-rice-border/60 flex flex-wrap items-center gap-5">
            <span className="text-xs uppercase tracking-[0.16em] text-ink-caption">
              {language === 'zh-HK' ? '醫師' : 'Practitioner'}
            </span>
            <button
              type="button"
              onClick={() => updateFilter('doctor', 'all')}
              className={`py-1 text-xs sm:text-sm border-b-2 transition-colors ${
                selectedDoctor === 'all'
                  ? 'border-amberwarm text-ink font-medium'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {t.common.allFilter}
            </button>
            {DOCTORS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => updateFilter('doctor', doc.id)}
                className={`py-1 text-xs sm:text-sm border-b-2 transition-colors ${
                  selectedDoctor === doc.id
                    ? 'border-amberwarm text-ink font-medium'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {pick(doc.name)}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredCases.length === 0 ? (
          <div className="py-16 text-center border-b border-rice-border space-y-4">
            <p className="text-sm text-ink-muted">
              {language === 'zh-HK'
                ? '此專科的新病案正在整理上傳中，歡迎先查看其他分科案例或直接向醫師查詢。'
                : 'More cases for this specialty are being documented. View all cases or message our clinic directly.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="px-5 py-2.5 bg-ink text-rice text-sm tracking-wide min-h-[44px]"
            >
              {t.common.viewAll}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-rice-border border-b border-rice-border">
            {filteredCases.map((item, idx) => {
              const specialty = SPECIALTIES.find((s) => s.id === item.specialtyId);
              const doctor = DOCTORS.find((d) => d.id === item.doctorId);

              return (
                <article key={item.id} className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3 space-y-1.5 text-xs">
                    <p className="text-amberwarm font-medium tracking-[0.18em]">
                      CASE {String(idx + 1).padStart(2, '0')}
                    </p>
                    {specialty && <p className="text-ink font-medium">{pick(specialty.title)}</p>}
                    <p className="text-ink-caption">{pick(item.durationTag)}</p>
                    <p className="text-ink-muted pt-1">
                      {doctor ? pick(doctor.name) : ''}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink">
                      <Link
                        to={`/cases/${item.slug}`}
                        className="hover:text-amberwarm transition-colors"
                      >
                        {pick(item.title)}
                      </Link>
                    </h2>
                    <p className="text-sm sm:text-base text-ink-muted leading-[1.8]">
                      {pick(item.subtitle)}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-muted/90 leading-[1.75] line-clamp-2">
                      {pick(item.patientProfile)}
                    </p>
                    <div className="pt-2">
                      <Link
                        to={`/cases/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-amberwarm border-b border-rice-border hover:border-amberwarm pb-0.5 transition-colors"
                      >
                        <span>{t.common.readMore}</span>
                        <span>→</span>
                      </Link>
                    </div>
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
