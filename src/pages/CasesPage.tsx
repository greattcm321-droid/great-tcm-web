import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText, UserCheck } from 'lucide-react';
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
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '臨床筆記與辨證思考' : 'CLINICAL CASE ARCHIVE'}
          title={language === 'zh-HK' ? '中醫病案分享' : 'Clinical Case Studies'}
          subtitle={
            language === 'zh-HK'
              ? '每宗個案均按「主訴背景 → 中醫辨證 → 調理方案 → 進度與醫囑」結構記錄，協助你了解實際診療邏輯。'
              : 'Structured into Patient Profile, TCM Differentiation, Treatment Plan, and Clinical Outcome so you know what to expect.'
          }
        />

        {/* Filters */}
        <div className="bg-white/85 border border-rice-border rounded-2xl p-5 space-y-4 shadow-paper">
          <div>
            <p className="text-xs font-semibold text-ink-caption mb-2">
              {language === 'zh-HK' ? '按專科篩選' : 'Filter by Specialty'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateFilter('specialty', 'all')}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  selectedSpecialty === 'all'
                    ? 'bg-pine text-white'
                    : 'bg-rice-secondary text-ink-muted hover:text-pine'
                }`}
              >
                {t.common.allFilter}
              </button>
              {SPECIALTIES.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => updateFilter('specialty', sp.id)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    selectedSpecialty === sp.id
                      ? 'bg-pine text-white'
                      : 'bg-rice-secondary text-ink-muted hover:text-pine'
                  }`}
                >
                  {pick(sp.shortTitle)}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-rice-border/70">
            <p className="text-xs font-semibold text-ink-caption mb-2">
              {language === 'zh-HK' ? '按主診醫師篩選' : 'Filter by Practitioner'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateFilter('doctor', 'all')}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  selectedDoctor === 'all'
                    ? 'bg-goji text-white'
                    : 'bg-rice-secondary text-ink-muted hover:text-goji'
                }`}
              >
                {t.common.allFilter}
              </button>
              {DOCTORS.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => updateFilter('doctor', doc.id)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    selectedDoctor === doc.id
                      ? 'bg-goji text-white'
                      : 'bg-rice-secondary text-ink-muted hover:text-goji'
                  }`}
                >
                  {pick(doc.name)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredCases.length === 0 ? (
          <div className="text-center py-14 bg-white/80 border border-rice-border rounded-2xl space-y-3">
            <FileText className="w-8 h-8 text-bronze mx-auto" />
            <p className="text-ink-muted">
              {language === 'zh-HK'
                ? '此專科的新病案正在整理上傳中，歡迎先查看其他分科案例或直接向醫師查詢。'
                : 'More cases for this specialty are being documented. View all cases or message our clinic directly.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="px-4 py-2 rounded-lg bg-pine text-white text-sm font-medium"
            >
              {t.common.viewAll}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCases.map((item) => {
              const specialty = SPECIALTIES.find((s) => s.id === item.specialtyId);
              const doctor = DOCTORS.find((d) => d.id === item.doctorId);

              return (
                <article
                  key={item.id}
                  className="bg-white/90 border border-rice-border hover:border-bronze rounded-2xl p-6 sm:p-7 shadow-paper transition-all flex flex-col justify-between neo-corner-frame"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                      {specialty && (
                        <span className="px-2.5 py-1 rounded-full bg-pine-tint text-pine font-semibold">
                          {pick(specialty.title)}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full bg-bronze-tint text-ink-muted">
                        {pick(item.durationTag)}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-pine mb-2.5">
                      <Link
                        to={`/cases/${item.slug}`}
                        className="hover:text-goji transition-colors"
                      >
                        {pick(item.title)}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed mb-4">
                      {pick(item.subtitle)}
                    </p>
                    <p className="text-xs sm:text-sm text-ink/80 bg-rice/90 border border-rice-border/70 rounded-xl p-3.5 line-clamp-3">
                      {pick(item.patientProfile)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-rice-border flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <UserCheck className="w-4 h-4 text-pine" />
                      {doctor ? pick(doctor.name) : ''}
                    </span>
                    <Link
                      to={`/cases/${item.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-goji hover:text-goji-dark"
                    >
                      <span>{t.common.readMore}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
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
