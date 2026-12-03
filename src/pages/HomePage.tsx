import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinic';
import { SPECIALTIES } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { SEED_REVIEWS } from '../data/seedReviews';
import { CLINICAL_CASES } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpecialtyCard } from '../components/ui/SpecialtyCard';
import { ReviewCard } from '../components/ui/ReviewCard';
import { Reveal } from '../components/ui/Reveal';

export const HomePage: React.FC = () => {
  const { language, t, pick } = useLanguage();

  useSEO({
    title:
      language === 'zh-HK'
        ? '杞子中醫診所 Great TCM｜上環註冊中醫・針灸・內科・骨傷痛症・婦科調理'
        : 'Great TCM Clinic｜Sheung Wan Registered TCM・Acupuncture・Internal & Pain Care',
    description:
      language === 'zh-HK'
        ? '位於香港上環新街 1 號地下。傳承古法，調和身心，一人一方精準辨證。提供針灸痛症、濕疹皮膚、婦科備孕、腸胃睡眠及兒少調理。'
        : 'Registered Chinese Medicine clinic in Sheung Wan, Hong Kong. Individualized acupuncture, structural tuina, and concentrated herbal prescriptions.',
    includeClinicJsonLd: true,
  });

  return (
    <div>
      {/* Section 1: Centered Symmetrical Hero */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-amberwarm">
            {t.home.eyebrow}
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-ink leading-[1.35] tracking-wider">
            {language === 'zh-HK' ? (
              <>
                <span className="inline-block">杞子中醫</span>
                <span className="mx-2 sm:mx-3 text-amberwarm/75">—</span>
                <span className="inline-block">傳承古法，調和身心</span>
              </>
            ) : (
              t.home.heroTitle
            )}
          </h1>

          <p className="text-sm sm:text-base text-ink-muted max-w-xl mx-auto leading-[1.85]">
            {t.home.heroSubtitle}
          </p>

          <div className="pt-4 flex flex-col items-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-ink hover:bg-amberwarm text-rice text-sm tracking-[0.16em] transition-colors min-h-[44px]"
            >
              {t.home.heroCtaPrimary}
            </Link>
            <Link
              to="/quiz"
              className="text-xs sm:text-sm tracking-wide text-ink-muted hover:text-amberwarm transition-colors py-1"
            >
              {t.home.heroCtaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial Clinic Space Banner */}
      <section className="pb-16 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-rice-secondary">
            <img
              src={`${import.meta.env.BASE_URL}images/clinic-reishi-desk.jpg`}
              alt={
                language === 'zh-HK'
                  ? '杞子中醫診所接待處與靈芝原木空間'
                  : 'Great TCM Clinic reception and timber sanctuary'
              }
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Brand Philosophy (Asymmetrical Split) */}
      <section className="py-16 sm:py-28 bg-rice-secondary border-y border-rice-border">
        <Reveal>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] w-full overflow-hidden bg-rice">
                <img
                  src={`${import.meta.env.BASE_URL}images/clinic-zen-water.jpg`}
                  alt={
                    language === 'zh-HK'
                      ? '杞子中醫靜謐茶水角落'
                      : 'Calm herbal detail inside Great TCM Clinic'
                  }
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm">
                {language === 'zh-HK' ? '診所理念' : 'CLINIC PHILOSOPHY'}
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-medium text-ink leading-[1.4] tracking-wide">
                {t.home.philosophyTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-[1.85] max-w-2xl">
                {t.home.philosophyBody}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm tracking-wide text-ink hover:text-amberwarm border-b border-ink/30 hover:border-amberwarm pb-1 transition-colors"
                >
                  <span>{t.nav.about}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Eight-Specialty Minimal Grid */}
      <section className="py-16 sm:py-28">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <SectionHeader
              eyebrow={language === 'zh-HK' ? '專科診療矩陣' : 'CLINICAL SPECIALTIES'}
              title={t.home.specialtiesTitle}
              subtitle={t.home.specialtiesSubtitle}
            />

            <div className="grid grid-cols-2 lg:grid-cols-5 border-b border-rice-border">
              {SPECIALTIES.map((specialty, index) => (
                <SpecialtyCard key={specialty.id} specialty={specialty} index={index} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm tracking-wide text-ink-muted hover:text-amberwarm transition-colors"
              >
                <span>
                  {t.common.viewAll} {t.nav.services}
                </span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 5A: Practitioners & Reviews & Cases Spotlight */}
      <section className="py-16 sm:py-28 bg-rice-secondary border-t border-rice-border">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
            {/* Practitioners Preview */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm mb-2">
                    {language === 'zh-HK' ? '專業團隊' : 'PRACTITIONERS'}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-wide">
                    {t.home.teamTitle}
                  </h2>
                </div>
                <Link
                  to="/team"
                  className="text-sm text-ink-muted hover:text-amberwarm transition-colors"
                >
                  {t.common.viewAll} →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-rice-border pb-10">
                {DOCTORS.map((doc) => (
                  <div
                    key={doc.id}
                    className="pt-6 border-t border-rice-border flex items-start gap-5"
                  >
                    <div className="w-12 h-12 shrink-0 border border-ochre text-ochre flex items-center justify-center font-serif text-xl font-medium">
                      {doc.id === 'lau' ? '劉' : '黃'}
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {pick(doc.name)}
                      </h3>
                      <p className="text-xs text-ink-caption">{pick(doc.registration)}</p>
                      <p className="text-sm text-ink-muted leading-[1.75]">
                        {doc.specialties
                          .slice(0, 3)
                          .map((s) => pick(s))
                          .join(' · ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Reviews & Cases */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm mb-2">
                      {language === 'zh-HK' ? '患者口碑' : 'PATIENT VOICES'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {t.home.reviewsTitle}
                    </h2>
                  </div>
                  <Link
                    to="/reviews"
                    className="text-sm text-ink-muted hover:text-amberwarm transition-colors"
                  >
                    {t.common.viewAll} →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-rice-border">
                  {SEED_REVIEWS.slice(0, 2).map((rev) => (
                    <ReviewCard key={rev.id} review={rev} />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm mb-2">
                      {language === 'zh-HK' ? '臨床筆記' : 'CASE NOTES'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {t.home.casesTitle}
                    </h2>
                  </div>
                  <Link
                    to="/cases"
                    className="text-sm text-ink-muted hover:text-amberwarm transition-colors"
                  >
                    {t.common.viewAll} →
                  </Link>
                </div>

                <div className="divide-y divide-rice-border border-y border-rice-border">
                  {CLINICAL_CASES.slice(0, 3).map((item) => (
                    <Link
                      key={item.id}
                      to={`/cases/${item.slug}`}
                      className="block py-5 group"
                    >
                      <p className="text-xs text-amberwarm mb-1">
                        {item.type === 'article' ? t.cases.typeArticle : t.cases.typeCase} ·{' '}
                        {item.publishedAt}
                      </p>
                      <h3 className="font-serif text-base sm:text-lg font-medium text-ink group-hover:text-amberwarm transition-colors leading-snug">
                        {pick(item.title)}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 5B: Closing Clinic Hours, Address & Storefront */}
      <section className="py-16 sm:py-28 border-t border-rice-border">
        <Reveal>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm">
                {language === 'zh-HK' ? '診症資訊與地址' : 'VISIT & HOURS'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-wide">
                {language === 'zh-HK'
                  ? '上環新街一號地下・靜候閣下'
                  : 'G/F, 1 New Street, Sheung Wan'}
              </h2>

              <dl className="divide-y divide-rice-border border-y border-rice-border text-sm">
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-ink-caption">
                    {language === 'zh-HK' ? '應診時間' : 'Opening Hours'}
                  </dt>
                  <dd className="text-ink">{pick(CLINIC_INFO.hours.summary)}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-ink-caption">
                    {language === 'zh-HK' ? '診所地址' : 'Address'}
                  </dt>
                  <dd className="text-ink">{pick(CLINIC_INFO.address)}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-ink-caption">
                    {language === 'zh-HK' ? '交通指引' : 'Directions'}
                  </dt>
                  <dd className="text-ink-muted sm:text-right">{pick(CLINIC_INFO.mtrHint)}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-ink-caption">WhatsApp / Tel</dt>
                  <dd className="text-ink">{CLINIC_INFO.phoneDisplay}</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center px-6 py-3 bg-ink hover:bg-amberwarm text-rice text-sm tracking-wider transition-colors min-h-[44px]"
                >
                  {t.nav.bookCta}
                </Link>
                <a
                  href={buildBookingWhatsAppUrl({ language })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 border border-rice-border hover:border-ink text-ink text-sm tracking-wide transition-colors min-h-[44px]"
                >
                  {t.common.whatsappBook}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-rice-secondary">
                <img
                  src={`${import.meta.env.BASE_URL}images/clinic-storefront.jpg`}
                  alt={
                    language === 'zh-HK'
                      ? '杞子中醫診所上環新街門面'
                      : 'Great TCM Clinic storefront at New Street Sheung Wan'
                  }
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
