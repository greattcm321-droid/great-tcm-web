import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Coffee,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { SPECIALTIES } from '../data/specialties';
import { CLINICAL_CASES } from '../data/cases';
import { DOCTORS } from '../data/doctors';
import { SEED_REVIEWS } from '../data/seedReviews';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpecialtyCard } from '../components/ui/SpecialtyCard';
import { ReviewCard } from '../components/ui/ReviewCard';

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

  const whatsappHeroUrl = buildBookingWhatsAppUrl({ language });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-rice-border bg-gradient-to-b from-rice via-rice to-rice-secondary/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pine-tint border border-pine/15 text-pine text-xs sm:text-sm font-medium">
                <Sparkles className="w-3.5 h-3.5 text-goji" />
                <span>{t.home.eyebrow}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold text-pine leading-[1.24] tracking-tight">
                {t.home.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                {t.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-goji hover:bg-goji-dark text-white font-medium shadow-paper hover:shadow-elevated transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t.home.heroCtaPrimary}</span>
                </a>

                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/90 hover:bg-white border border-pine/25 text-pine font-medium shadow-sm transition-all"
                >
                  <ClipboardList className="w-5 h-5 text-bronze" />
                  <span>{t.home.heroCtaSecondary}</span>
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-ink-muted">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pine shrink-0" />
                  <span>
                    {language === 'zh-HK'
                      ? '港大中醫學士註冊醫師主理'
                      : 'HKU-Trained Registered CMPs'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pine shrink-0" />
                  <span>
                    {language === 'zh-HK'
                      ? '一人一方・即沖濃縮中藥'
                      : 'Tailored Concentrated Granules'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pine shrink-0" />
                  <span>{pick(CLINIC_INFO.address)}</span>
                </div>
              </div>
            </div>

            {/* Neo-Chinese Arched Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative max-w-md mx-auto">
                <div className="rounded-arch bg-rice-secondary border-2 border-pine/20 p-5 sm:p-6 shadow-elevated neo-corner-frame">
                  <img
                    src={`${import.meta.env.BASE_URL}images/clinic-sanctuary.svg`}
                    alt={
                      language === 'zh-HK'
                        ? '杞子中醫診所上環空間意象'
                        : 'Great TCM Sheung Wan Clinic Botanical Arch'
                    }
                    className="w-full h-auto rounded-2xl"
                  />
                  <div className="mt-4 bg-white/90 border border-rice-border rounded-xl p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-goji font-semibold">
                        {language === 'zh-HK' ? '一人一方・辨證論治' : 'ONE PATIENT, ONE FORMULA'}
                      </p>
                      <p className="text-sm font-medium text-pine mt-0.5">
                        {pick(CLINIC_INFO.hours.summary)}
                      </p>
                    </div>
                    <Link
                      to="/booking"
                      className="shrink-0 w-10 h-10 rounded-full bg-pine text-white flex items-center justify-center hover:bg-pine-dark transition-colors"
                      aria-label={t.nav.bookCta}
                    >
                      <CalendarCheck className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Brief */}
      <section className="py-16 sm:py-20 bg-rice-secondary/60 border-b border-rice-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-bronze-tint text-pine border border-bronze/30 text-xs font-semibold tracking-widest">
            {language === 'zh-HK' ? '診所理念' : 'CLINIC PHILOSOPHY'}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-pine">
            {t.home.philosophyTitle}
          </h2>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl mx-auto">
            {t.home.philosophyBody}
          </p>
          <div className="pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-goji hover:text-goji-dark underline-offset-4 hover:underline"
            >
              <span>{t.nav.about}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8-Specialty Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={language === 'zh-HK' ? '專科診療矩陣' : 'CLINICAL SPECIALTIES'}
            title={t.home.specialtiesTitle}
            subtitle={t.home.specialtiesSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPECIALTIES.map((specialty) => (
              <SpecialtyCard key={specialty.id} specialty={specialty} compact />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-pine text-pine hover:bg-pine hover:text-white font-medium transition-colors"
            >
              <span>{t.common.viewAll} {t.nav.services}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-16 sm:py-20 bg-rice-secondary/70 border-y border-rice-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeader
              align="left"
              eyebrow={language === 'zh-HK' ? '辨證實錄' : 'CASE ARCHIVE'}
              title={t.home.casesTitle}
              subtitle={t.home.casesSubtitle}
            />
            <Link
              to="/cases"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-goji hover:text-goji-dark shrink-0 mb-4"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLINICAL_CASES.map((item) => {
              const specialty = SPECIALTIES.find((s) => s.id === item.specialtyId);
              const doctor = DOCTORS.find((d) => d.id === item.doctorId);

              return (
                <article
                  key={item.id}
                  className="bg-white/90 border border-rice-border hover:border-bronze rounded-2xl p-6 shadow-paper transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                      {specialty && (
                        <span className="px-2.5 py-1 rounded-full bg-pine-tint text-pine font-medium">
                          {pick(specialty.shortTitle)}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full bg-bronze-tint text-ink-muted">
                        {pick(item.durationTag)}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-pine mb-2">
                      <Link
                        to={`/cases/${item.slug}`}
                        className="hover:text-goji transition-colors"
                      >
                        {pick(item.title)}
                      </Link>
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed mb-4">
                      {pick(item.subtitle)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rice-border/80 flex items-center justify-between text-xs">
                    <span className="text-ink-caption">
                      {t.common.attendingDoctor}：{doctor ? pick(doctor.name) : ''}
                    </span>
                    <Link
                      to={`/cases/${item.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-goji hover:text-goji-dark"
                    >
                      <span>{t.common.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practitioners Preview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={language === 'zh-HK' ? '專業註冊團隊' : 'MEDICAL TEAM'}
            title={t.home.teamTitle}
            subtitle={t.home.teamSubtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="bg-white/90 border border-rice-border rounded-2xl p-6 sm:p-8 shadow-paper neo-corner-frame flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-goji mb-1">
                        <Award className="w-3.5 h-3.5" />
                        {pick(doc.title)}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-pine">{pick(doc.name)}</h3>
                      <p className="text-xs text-ink-caption mt-1">{pick(doc.registration)}</p>
                    </div>
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-serif text-xl font-bold text-white shrink-0 ${
                        doc.accentColor === 'pine' ? 'bg-pine' : 'bg-goji'
                      }`}
                    >
                      {doc.id === 'lau' ? '劉' : '黃'}
                    </div>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed mb-4">{pick(doc.bio)}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {doc.specialties.slice(0, 4).map((sp, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-full bg-rice-secondary text-ink-muted text-xs border border-rice-border"
                      >
                        {pick(sp)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-rice-border flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/team"
                    className="text-sm font-medium text-pine hover:underline underline-offset-4"
                  >
                    {t.common.readMore} →
                  </Link>
                  <a
                    href={buildBookingWhatsAppUrl({ language, doctorName: pick(doc.name) })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-pine hover:bg-pine-dark text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {language === 'zh-HK'
                        ? `預約${doc.id === 'lau' ? '劉' : '黃'}醫師`
                        : `Book ${doc.id === 'lau' ? 'Dr. Lau' : 'Dr. Wong'}`}
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approved Reviews Preview */}
      <section className="py-16 sm:py-20 bg-rice-secondary/60 border-y border-rice-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={language === 'zh-HK' ? '真實口碑' : 'PATIENT STORIES'}
            title={t.home.reviewsTitle}
            subtitle={t.home.reviewsSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEED_REVIEWS.slice(0, 3).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-rice-border hover:border-pine text-pine font-medium shadow-sm transition-colors"
            >
              <span>{t.common.viewAll} {t.nav.reviews}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quiz & Shop Callout */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-pine text-rice rounded-3xl p-8 sm:p-12 shadow-elevated relative overflow-hidden">
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-bronze text-xs font-semibold">
                <Coffee className="w-3.5 h-3.5" />
                {language === 'zh-HK' ? '居家養生延伸' : 'DAILY WELLNESS'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {t.home.quizShopTitle}
              </h2>
              <p className="text-rice/85 text-sm sm:text-base leading-relaxed">
                {t.home.quizShopDesc}
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-goji hover:bg-goji-dark text-white font-medium transition-colors"
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>{t.home.quizBtn}</span>
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium transition-colors"
                >
                  <span>{t.home.shopBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
