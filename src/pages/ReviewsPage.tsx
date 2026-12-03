import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { SEED_REVIEWS } from '../data/seedReviews';
import { DOCTORS } from '../data/doctors';
import { SPECIALTIES } from '../data/specialties';
import { PatientReview } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { fetchApprovedReviews, isGasConfigured } from '../services/reviewsSheetApi';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ReviewCard } from '../components/ui/ReviewCard';

export const ReviewsPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [remoteReviews, setRemoteReviews] = useState<PatientReview[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(isGasConfigured);

  const [doctorFilter, setDoctorFilter] = useState<string>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '臨床口碑與患者回饋｜杞子中醫診所 Great TCM'
        : 'Patient Reviews｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '瀏覽杞子中醫診所真實患者分享：痛症針灸網球肘康復、濕疹調理、婦科調經、內分泌代謝及心血管調養口碑。'
        : 'Read patient reviews of Great TCM Clinic across acupuncture, eczema care, gynecology, endocrine, and cardiovascular wellness.',
    canonicalPath: '/reviews',
  });

  useEffect(() => {
    let active = true;
    fetchApprovedReviews().then((res) => {
      if (!active) return;
      setRemoteReviews(res.reviews);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const allReviews = useMemo(() => {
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
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '患者實錄與口碑' : 'PATIENT STORIES'}
          title={t.reviews.pageTitle}
          subtitle={t.reviews.pageSubtitle}
        />

        {/* Editorial Rating Summary Strip */}
        <div className="bg-clay border border-hairline p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="pr-6 border-r border-hairline text-center shrink-0">
              <p className="font-serif text-4xl font-medium text-sumi">{averageRating}</p>
              <div className="flex items-center justify-center gap-0.5 text-persimmon mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-persimmon" />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-serif text-lg sm:text-xl font-medium text-sumi">
                {language === 'zh-HK'
                  ? `${allReviews.length} 則患者真實回饋`
                  : `${allReviews.length} Patient Reviews`}
              </span>
              <p className="text-xs sm:text-sm text-sumi-stone leading-relaxed">
                {language === 'zh-HK'
                  ? '每則回饋均由到診患者分享並隱藏個人資料；亦可瀏覽醫道手記或 Google Maps 公開評價。'
                  : 'All feedback is shared by visiting patients with privacy protected; also explore our Journal or Google Maps reviews.'}
              </p>
              {isLoading && (
                <p className="text-xs text-sumi-caption transition-opacity duration-500">
                  {t.reviews.loadingSheet}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/cases"
              className="inline-flex items-center justify-center px-4 py-3 border border-hairline bg-washi/60 hover:border-sumi text-sumi text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              {t.nav.cases} →
            </Link>
            <a
              href={CLINIC_INFO.googleMapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-roast hover:bg-persimmon text-sumi-light text-xs sm:text-sm tracking-wider transition-colors min-h-[44px]"
            >
              <span>{t.reviews.googleMapsBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Hairline Filters (All 10 Specialties) */}
        <div className="border-y border-hairline py-5 space-y-4">
          <div className="flex flex-wrap items-center gap-5">
            <span className="text-xs uppercase tracking-[0.16em] text-sumi-caption">
              {t.reviews.filterByDoctor}
            </span>
            <button
              type="button"
              onClick={() => setDoctorFilter('all')}
              className={`py-1 text-xs sm:text-sm border-b-2 transition-colors ${
                doctorFilter === 'all'
                  ? 'border-persimmon text-sumi font-medium'
                  : 'border-transparent text-sumi-stone hover:text-sumi'
              }`}
            >
              {t.common.allFilter}
            </button>
            {DOCTORS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setDoctorFilter(doc.id)}
                className={`py-1 text-xs sm:text-sm border-b-2 transition-colors ${
                  doctorFilter === doc.id
                    ? 'border-persimmon text-sumi font-medium'
                    : 'border-transparent text-sumi-stone hover:text-sumi'
                }`}
              >
                {pick(doc.name)}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-hairline flex items-center gap-5 overflow-x-auto whitespace-nowrap no-scrollbar">
            <span className="text-xs uppercase tracking-[0.16em] text-sumi-caption shrink-0">
              {t.reviews.filterBySpecialty}
            </span>
            <button
              type="button"
              onClick={() => setSpecialtyFilter('all')}
              className={`py-1 text-xs sm:text-sm border-b-2 transition-colors shrink-0 ${
                specialtyFilter === 'all'
                  ? 'border-persimmon text-sumi font-medium'
                  : 'border-transparent text-sumi-stone hover:text-sumi'
              }`}
            >
              {t.common.allFilter}
            </button>
            {SPECIALTIES.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpecialtyFilter(sp.id)}
                className={`py-1 text-xs sm:text-sm border-b-2 transition-colors shrink-0 ${
                  specialtyFilter === sp.id
                    ? 'border-persimmon text-sumi font-medium'
                    : 'border-transparent text-sumi-stone hover:text-sumi'
                }`}
              >
                {pick(sp.shortTitle)}
              </button>
            ))}
          </div>
        </div>

        {/* Review Grid */}
        {filteredReviews.length === 0 ? (
          <div className="py-14 text-center border-b border-hairline space-y-4">
            <p className="text-sm text-sumi-stone">{t.reviews.emptyFiltered}</p>
            <button
              type="button"
              onClick={() => {
                setDoctorFilter('all');
                setSpecialtyFilter('all');
              }}
              className="px-5 py-2.5 bg-roast text-sumi-light text-sm min-h-[44px]"
            >
              {t.common.allFilter}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 border-b border-hairline">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
