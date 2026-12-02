import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, RefreshCw, ShieldCheck, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { SEED_REVIEWS } from '../data/seedReviews';
import { DOCTORS } from '../data/doctors';
import { SPECIALTIES } from '../data/specialties';
import { PatientReview } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { fetchApprovedReviews, isGasConfigured } from '../services/reviewsSheetApi';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ReviewCard } from '../components/ui/ReviewCard';

export const ReviewsPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [remoteReviews, setRemoteReviews] = useState<PatientReview[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(isGasConfigured);
  const [isLiveConnected, setIsLiveConnected] = useState(false);

  const [doctorFilter, setDoctorFilter] = useState<string>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');

  useSEO({
    title:
      language === 'zh-HK'
        ? '患者回饋與真實評價｜杞子中醫診所 Great TCM'
        : 'Patient Reviews｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '瀏覽杞子中醫診所真實患者分享：痛症針灸網球肘康復、濕疹調理、婦科調經及睡眠改善口碑。'
        : 'Read verified patient reviews of Great TCM Clinic across acupuncture, eczema care, gynecology, and sleep wellness.',
  });

  useEffect(() => {
    let active = true;
    fetchApprovedReviews().then((res) => {
      if (!active) return;
      setRemoteReviews(res.reviews);
      setIsLiveConnected(res.isLiveConnected);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const allReviews = useMemo(() => {
    // Combine live Sheet-approved reviews (newest first) + curated static seed reviews
    return [...remoteReviews, ...SEED_REVIEWS];
  }, [remoteReviews]);

  const filteredReviews = useMemo(() => {
    return allReviews.filter((rev) => {
      const matchDoctor =
        doctorFilter === 'all' ||
        rev.doctorId === doctorFilter ||
        rev.doctorName.includes(doctorFilter === 'lau' ? '劉' : '黃') ||
        rev.doctorName.toLowerCase().includes(doctorFilter);

      const matchSpecialty =
        specialtyFilter === 'all' ||
        rev.specialtyId === specialtyFilter ||
        rev.specialtyName.includes(specialtyFilter);

      return matchDoctor && matchSpecialty;
    });
  }, [allReviews, doctorFilter, specialtyFilter]);

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '口碑與就診分享' : 'PATIENT FEEDBACK'}
          title={t.reviews.pageTitle}
          subtitle={t.reviews.pageSubtitle}
        />

        {/* Rating Summary Banner */}
        <div className="bg-white/90 border border-rice-border rounded-3xl p-6 sm:p-8 shadow-paper flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-pine text-white rounded-2xl px-5 py-4 text-center shrink-0">
              <p className="font-serif text-3xl font-bold">{averageRating}</p>
              <div className="flex items-center justify-center gap-0.5 text-amber-300 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-300" />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg sm:text-xl font-bold text-pine">
                  {language === 'zh-HK'
                    ? `${allReviews.length} 則精選經核實回饋`
                    : `${allReviews.length} Verified Patient Reviews`}
                </span>
                {isLiveConnected && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pine-tint text-pine text-xs font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.reviews.sheetConnectedBadge}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-ink-muted">
                {language === 'zh-HK'
                  ? '每則回饋均由到診患者分享並隱藏個人資料；你亦可於 Google Maps 查看所有公開評價。'
                  : 'All feedback is privacy-protected and verified; you can also read all public Google Maps reviews.'}
              </p>
              {isLoading && (
                <p className="inline-flex items-center gap-1.5 text-xs text-bronze font-medium">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{t.reviews.loadingSheet}</span>
                </p>
              )}
            </div>
          </div>

          <a
            href={CLINIC_INFO.googleMapsReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-medium transition-colors shrink-0"
          >
            <span>{t.reviews.googleMapsBtn}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Filters */}
        <div className="bg-white/85 border border-rice-border rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-caption mr-2">
              {t.reviews.filterByDoctor}:
            </span>
            <button
              type="button"
              onClick={() => setDoctorFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                doctorFilter === 'all'
                  ? 'bg-pine text-white'
                  : 'bg-rice-secondary text-ink-muted hover:text-pine'
              }`}
            >
              {t.common.allFilter}
            </button>
            {DOCTORS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setDoctorFilter(doc.id)}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  doctorFilter === doc.id
                    ? 'bg-pine text-white'
                    : 'bg-rice-secondary text-ink-muted hover:text-pine'
                }`}
              >
                {pick(doc.name)}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-rice-border/70 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-caption mr-2">
              {t.reviews.filterBySpecialty}:
            </span>
            <button
              type="button"
              onClick={() => setSpecialtyFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                specialtyFilter === 'all'
                  ? 'bg-goji text-white'
                  : 'bg-rice-secondary text-ink-muted hover:text-goji'
              }`}
            >
              {t.common.allFilter}
            </button>
            {SPECIALTIES.slice(0, 6).map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpecialtyFilter(sp.id)}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  specialtyFilter === sp.id
                    ? 'bg-goji text-white'
                    : 'bg-rice-secondary text-ink-muted hover:text-goji'
                }`}
              >
                {pick(sp.shortTitle)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredReviews.length === 0 ? (
          <div className="bg-white/80 border border-rice-border rounded-2xl p-10 text-center space-y-3">
            <p className="text-ink-muted">{t.reviews.emptyFiltered}</p>
            <button
              type="button"
              onClick={() => {
                setDoctorFilter('all');
                setSpecialtyFilter('all');
              }}
              className="px-4 py-2 rounded-lg bg-pine text-white text-sm font-medium"
            >
              {t.common.allFilter}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
