import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { SPECIALTIES, formatSpecialtyNumeral } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { Reveal } from '../components/ui/Reveal';

export const ServicesPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const { specialtySlug } = useParams<{ specialtySlug?: string }>();
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const navigate = useNavigate();

  const tabParam = (searchParams.get('tab') ?? '').trim().toLowerCase();
  const hashParam = hash.replace(/^#/, '').trim().toLowerCase();
  const requestedSlug = (specialtySlug ?? '').trim().toLowerCase() || tabParam || hashParam;

  const activeSpecialty = useMemo(() => {
    if (requestedSlug) {
      const matched = SPECIALTIES.find(
        (s) => s.slug.toLowerCase() === requestedSlug || s.id.toLowerCase() === requestedSlug
      );
      if (matched) return matched;
    }
    return SPECIALTIES[0];
  }, [requestedSlug]);

  const isSpecialtySubroute = Boolean(requestedSlug);

  usePageMeta({
    title: isSpecialtySubroute
      ? language === 'zh-HK'
        ? `${pick(activeSpecialty.title)}｜分科療程 – 杞子中醫診所 Great TCM`
        : `${pick(activeSpecialty.title)}｜Specialties – Great TCM Clinic`
      : language === 'zh-HK'
        ? '分科療程｜十大患者導向專科 – 杞子中醫診所 Great TCM'
        : 'Specialties & Treatments｜Great TCM Clinic Sheung Wan',
    description: isSpecialtySubroute
      ? `${pick(activeSpecialty.summary)}（常見症狀：${activeSpecialty.symptoms
          .map((s) => pick(s))
          .join('、')}）`
      : language === 'zh-HK'
        ? '涵蓋傷科針灸痛症、濕疹皮膚、婦科調經、男女備孕、腸胃消化、失眠情志、兒少體質、腫瘤術後、內分泌代謝及心臟血管十大專科。'
        : 'Explore 10 TCM specialties at Great TCM: Acupuncture & Pain, Dermatology, Gynecology, Fertility, Digestive, Sleep, Pediatrics, Internal Medicine, Endocrine, and Cardiovascular.',
    canonicalPath: isSpecialtySubroute ? `/services/${activeSpecialty.slug}` : '/services',
  });

  // Sync legacy #hash or ?tab= visits cleanly to pre-rendered /services/:slug URL
  useEffect(() => {
    if (!specialtySlug && (hash || tabParam)) {
      navigate(`/services/${activeSpecialty.slug}`, { replace: true });
    }
  }, [specialtySlug, hash, tabParam, activeSpecialty.slug, navigate]);

  const activeIndex = SPECIALTIES.findIndex((s) => s.id === activeSpecialty.id);
  const assignedDoctors = DOCTORS.filter((d) => activeSpecialty.doctorIds.includes(d.id));

  const selectTab = (slug: string) => {
    navigate(`/services/${slug}`);
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
        {/* Clean Two-Column Editorial Header with Treatment Room Visual */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="section-label">
              {language === 'zh-HK' ? '症狀導向診療' : 'SYMPTOM-DRIVEN CARE'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-sumi tracking-[0.14em] leading-tight">
              {language === 'zh-HK' ? '分科療程與調理' : 'Specialties & Care'}
            </h1>
            <p className="text-sm sm:text-base text-sumi-stone leading-[1.95] tracking-[0.04em] max-w-xl">
              {language === 'zh-HK'
                ? '點選最貼近目前不適的專科分頁，集中瀏覽適用症狀、核心療法、主診註冊醫師與相關醫道手記。'
                : 'Select a specialty tab below to inspect symptoms addressed, therapeutic methods, attending practitioners, and related journal entries.'}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <div className="group aspect-[16/9] w-full overflow-hidden bg-clay">
              <img
                src={`${import.meta.env.BASE_URL}images/clinic-treatment-room.jpg`}
                alt={
                  language === 'zh-HK'
                    ? '杞子中醫診所治療室實景'
                    : 'Great TCM Clinic treatment room'
                }
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="text-xs text-sumi-caption tracking-[0.14em]">
              {language === 'zh-HK'
                ? '上環診室 ─ 溫灸神燈與靜謐療癒空間'
                : 'Sheung Wan Treatment Suite — Warm Moxibustion & Restorative Space'}
            </p>
          </div>
        </header>

        {/* Minimal Hairline Top Tab Bar (10 Specialties, horizontal scroll on mobile) */}
        <div className="border-b border-hairline">
          <div
            role="tablist"
            aria-label={language === 'zh-HK' ? '十大專科分類' : 'Ten Specialties'}
            className="flex items-center gap-6 sm:gap-7 overflow-x-auto whitespace-nowrap no-scrollbar -mb-px"
          >
            {SPECIALTIES.map((sp, idx) => {
              const isSelected = sp.id === activeSpecialty.id;
              return (
                <button
                  key={sp.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => selectTab(sp.slug)}
                  className={`py-4 text-sm tracking-wide transition-colors border-b-2 shrink-0 min-h-[44px] ${
                    isSelected
                      ? 'border-persimmon text-sumi font-medium'
                      : 'border-transparent text-sumi-stone hover:text-sumi'
                  }`}
                >
                  <span className="font-serif text-xs text-persimmon mr-1.5">
                    {formatSpecialtyNumeral(idx, language)}
                  </span>
                  <span>{pick(sp.shortTitle)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Two-Column Editorial View for Active Specialty */}
        <Reveal key={activeSpecialty.id} speed="fast">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-hairline">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="font-serif text-xs font-medium tracking-[0.22em] text-persimmon">
                  {formatSpecialtyNumeral(activeIndex, language)} ·{' '}
                  {language === 'zh-HK' ? '專科診療重點' : 'CLINICAL FOCUS'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-sumi tracking-[0.12em]">
                  {pick(activeSpecialty.title)}
                </h2>
                <p className="text-sm sm:text-base text-sumi-stone leading-[1.95] tracking-[0.04em]">
                  {pick(activeSpecialty.summary)}
                </p>
              </div>

              <div className="pt-6 border-t border-hairline space-y-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-sumi-caption">
                  {language === 'zh-HK' ? '常見適用症狀' : 'Common Symptoms Addressed'}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0 border-b border-hairline sm:border-b-0">
                  {activeSpecialty.symptoms.map((sym, i) => (
                    <li
                      key={i}
                      className="py-3 sm:border-b border-hairline text-sm text-sumi flex items-center gap-2.5"
                    >
                      <span className="text-xs text-persimmon shrink-0">◎</span>
                      <span>{pick(sym)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-clay p-6 sm:p-8 space-y-7 border border-hairline">
              <dl className="divide-y divide-hairline border-y border-hairline text-sm">
                <div className="py-4 space-y-2.5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-sumi-stone">
                    {language === 'zh-HK' ? '核心治療方式' : 'Treatment Modalities'}
                  </dt>
                  <dd className="space-y-1.5">
                    {activeSpecialty.modalities.map((mod, i) => (
                      <p key={i} className="text-sumi leading-[1.8]">
                        <span className="text-persimmon mr-2">◎</span>
                        {pick(mod)}
                      </p>
                    ))}
                  </dd>
                </div>

                <div className="py-4 space-y-2">
                  <dt className="text-xs uppercase tracking-[0.18em] text-sumi-stone">
                    {t.common.attendingDoctor}
                  </dt>
                  <dd className="flex flex-wrap gap-x-5 gap-y-2">
                    {assignedDoctors.map((doc) => (
                      <Link
                        key={doc.id}
                        to="/team"
                        className="text-sm text-sumi hover:text-persimmon border-b border-hairline hover:border-persimmon pb-0.5 transition-colors"
                      >
                        {pick(doc.name)}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3">
                <a
                  href={buildBookingWhatsAppUrl({
                    language,
                    specialtyName: pick(activeSpecialty.title),
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-sm tracking-[0.14em] transition-colors min-h-[44px]"
                >
                  {t.common.whatsappBook}
                </a>
                <Link
                  to={`/cases/category/${activeSpecialty.slug}`}
                  className="w-full inline-flex items-center justify-center px-6 py-3 border border-hairline bg-washi/60 hover:border-sumi text-sumi-stone hover:text-sumi text-sm transition-colors min-h-[44px]"
                >
                  {t.common.relatedCases} →
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        <p className="text-xs text-center text-sumi-caption">{t.common.disclaimerShort}</p>
      </div>
    </div>
  );
};
