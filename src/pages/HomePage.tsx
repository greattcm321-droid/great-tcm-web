import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinic';
import { SPECIALTIES } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { SEED_REVIEWS } from '../data/seedReviews';
import { KNOWLEDGE_ENTRIES } from '../data/cases';
import { PatientReview } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { fetchApprovedReviews } from '../services/reviewsSheetApi';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpecialtyCard } from '../components/ui/SpecialtyCard';
import { ReviewCard } from '../components/ui/ReviewCard';
import { Reveal } from '../components/ui/Reveal';

export const HomePage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [remoteReviews, setRemoteReviews] = useState<PatientReview[]>([]);

  useEffect(() => {
    let active = true;
    fetchApprovedReviews().then((res) => {
      if (!active) return;
      setRemoteReviews(res.reviews);
    });
    return () => {
      active = false;
    };
  }, []);

  const displayedReviews = [...remoteReviews, ...SEED_REVIEWS].slice(0, 3);

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '杞子中醫診所 Great TCM｜上環註冊中醫・針灸・內科・骨傷痛症・婦科調理'
        : 'Great TCM Clinic｜Sheung Wan Registered TCM・Acupuncture・Internal & Pain Care',
    description:
      language === 'zh-HK'
        ? '位於香港上環新街 1 號地下。傳承古法，調和身心，一人一方精準辨證。提供針灸痛症、濕疹皮膚、婦科備孕、內分泌代謝、心血管及兒少調理。'
        : 'Registered Chinese Medicine clinic in Sheung Wan, Hong Kong. Individualized acupuncture, structural tuina, and concentrated herbal prescriptions.',
    canonicalPath: '/',
    includeClinicJsonLd: true,
  });

  const coreModalities = [
    {
      kanji: '壹',
      enNum: '01',
      title: { zh: '一人一方濃縮中藥', en: 'Individualized Herbal Granules' },
      desc: {
        zh: '按當下舌脈四診處方，選用檢驗合格之即沖濃縮本草顆粒，溫潤調養臟腑。',
        en: 'GMP-certified concentrated herbal prescriptions tailored per consultation to harmonize internal organs.',
      },
      indications: {
        zh: '脾胃機能 ／ 睡眠失調 ／ 過敏與婦科調理',
        en: 'Digestive Health / Sleep / Allergy & Gynecology',
      },
      image: 'images/clinic-reishi-desk.jpg',
      objectPosition: 'object-[88%_50%]',
    },
    {
      kanji: '貳',
      enNum: '02',
      title: { zh: '精準針灸與古法溫灸', en: 'Acupuncture & Warm Moxibustion' },
      desc: {
        zh: '即棄無菌微針疏通經絡瘀阻，配合艾灸溫煦下焦與肩頸筋膜，平穩氣血節律。',
        en: 'Single-use sterile needles paired with gentle moxa to calm stress, pain, and cold stagnation.',
      },
      indications: {
        zh: '頸椎肩痛 ／ 網球肘 ／ 經期宮寒與失眠',
        en: 'Neck & Shoulder Pain / Tennis Elbow / Uterine Cold',
      },
      image: 'images/clinic-treatment-room.jpg',
      objectPosition: 'object-center',
    },
    {
      kanji: '參',
      enNum: '03',
      title: { zh: '跌打正骨與經絡理筋', en: 'Structural Tuina & Orthopedics' },
      desc: {
        zh: '循序鬆解深層肌腱結節與關節錯縫，無須暴力扳按，改善長期勞損與脊柱負荷。',
        en: 'Gentle biomechanical myofascial release restoring joint alignment without forceful manipulation.',
      },
      indications: {
        zh: '筋膜沾黏 ／ 脊柱側彎 ／ 運動扭傷復康',
        en: 'Fascia Tension / Scoliosis / Sports Sprain Rehab',
      },
      image: 'images/clinic-zen-water.jpg',
      objectPosition: 'object-[55%_80%]',
    },
  ];

  const visitSpecs = [
    {
      label: language === 'zh-HK' ? '交通指引' : 'Directions',
      value:
        language === 'zh-HK'
          ? '港鐵西營盤站 A1 出口步行 5 分鐘（近普仁街、東華醫院方向）'
          : '5-min walk from Sai Ying Pun MTR Station Exit A1',
    },
    {
      label: language === 'zh-HK' ? '應診時間' : 'Clinic Hours',
      value:
        language === 'zh-HK'
          ? '星期一至日 9:30 AM – 7:30 PM（午休 1:30 PM – 3:00 PM）'
          : 'Mon–Sun 9:30 AM – 7:30 PM (Lunch Break 1:30 PM – 3:00 PM)',
    },
    {
      label: language === 'zh-HK' ? '初診問診' : 'Initial Visit',
      value:
        language === 'zh-HK'
          ? '◎ 預留充裕時間詳盡望聞問切，建立個人體質調理檔案'
          : '◎ Unhurried Four-Examination diagnostics to establish your personal constitution profile',
    },
    {
      label: language === 'zh-HK' ? '配藥形式' : 'Prescriptions',
      value:
        language === 'zh-HK'
          ? '◎ GMP 認證濃縮中藥顆粒（一人一方），兼備針灸、溫灸及理筋正骨'
          : '◎ GMP-certified concentrated herbal granules (tailored per visit), paired with acupuncture & tuina',
    },
  ];

  const latestJournal = KNOWLEDGE_ENTRIES.slice(0, 4);

  return (
    <div>
      {/* ACT 1: 100vh Full-Bleed Tranquil Hero */}
      <section className="relative min-h-screen w-full flex items-end sm:items-center overflow-hidden bg-roast text-washi">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/clinic-reishi-desk.jpg`}
            alt={
              language === 'zh-HK'
                ? '杞子中醫診所接待處與靈芝原木空間'
                : 'Great TCM Clinic reception and timber sanctuary'
            }
            decoding="async"
            className="w-full h-full object-cover wabi-photo animate-slow-breathe"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(47,38,32,0.52) 0%, rgba(47,38,32,0.25) 48%, rgba(47,38,32,0.62) 100%)',
            }}
          />
          {/* Right-to-left gradient ensuring high contrast for vertical calligraphy over bright shelves */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to left, rgba(47, 38, 32, 0.65) 0%, rgba(47, 38, 32, 0.22) 42%, rgba(47, 38, 32, 0.05) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 pt-28 pb-24 sm:py-28 flex flex-col sm:flex-row sm:items-end justify-between gap-10">
          {/* Bottom-left subtle hairline links */}
          <div className="order-2 sm:order-1 space-y-5 max-w-md">
            <p className="text-xs tracking-[0.24em] text-sumi-light/85 uppercase">
              {language === 'zh-HK'
                ? '香港上環・新街一號地下'
                : 'G/F, 1 New Street, Sheung Wan'}
            </p>
            {language === 'en-US' && (
              <div className="space-y-3">
                <h1 className="font-serif text-4xl sm:text-5xl font-medium text-washi leading-[1.2] tracking-wide">
                  Classical Wisdom, Modern Balance
                </h1>
                <p className="text-sm sm:text-base text-sumi-light/85 leading-[1.9]">
                  Quiet one-on-one consultations in Sheung Wan — individualized herbal medicine, acupuncture, and structural care.
                </p>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-6 py-3 border border-washi/75 text-washi hover:bg-persimmon hover:border-persimmon text-xs sm:text-sm tracking-[0.18em] transition-colors min-h-[44px]"
              >
                {t.home.heroCtaPrimary}
              </Link>
              <Link
                to="/quiz"
                className="text-xs sm:text-sm tracking-[0.12em] text-sumi-light/85 hover:text-persimmon border-b border-sumi-light/35 hover:border-persimmon pb-1 transition-colors"
              >
                {t.home.heroCtaSecondary}
              </Link>
            </div>
          </div>

          {/* Right-side vertical poetry (vertical on ZH mobile & desktop, horizontal on EN) */}
          {language === 'zh-HK' && (
            <div className="order-1 sm:order-2 flex items-start justify-end gap-5 sm:gap-8 self-end sm:self-center">
              <p className="tategaki-hero font-serif text-xs sm:text-sm text-sumi-light/90 tracking-[0.28em] leading-loose pt-6">
                上環一隅　靜心問診 ・ 一人一方的本草療癒
              </p>
              <h1 className="tategaki-hero font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-washi tracking-[0.28em] leading-[1.55]">
                傳承古法
                <br />
                如草木般調和身心
              </h1>
            </div>
          )}
        </div>

        {/* Bottom Center Scroll Indicator */}
        <a
          href="#philosophy"
          aria-label={language === 'zh-HK' ? '往下探索' : 'Scroll down'}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-sumi-light/80 hover:text-washi transition-colors"
        >
          <span className="text-[10px] tracking-[0.28em] uppercase">
            {language === 'zh-HK' ? '往下探索' : 'SCROLL'}
          </span>
          <span className="relative w-px h-[44px] bg-sumi-light/25 overflow-hidden">
            <span className="absolute left-0 top-0 w-px h-3 bg-washi animate-scroll-drop" />
          </span>
        </a>
      </section>

      {/* ACT 2: Space & Intention (Asymmetrical Staggered Dual Photos) */}
      <section id="philosophy" className="py-20 sm:py-32">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              <p className="section-label">
                {language === 'zh-HK' ? '空間與心意' : 'SPACE & INTENTION'}
              </p>

              <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
                <h2 className="tategaki font-serif text-2xl sm:text-3xl font-medium text-sumi tracking-[0.22em] leading-[1.9] shrink-0">
                  {language === 'zh-HK' ? (
                    <>
                      上環一隅
                      <br />
                      靜候疲憊歸心
                    </>
                  ) : (
                    'A Quiet Corner in Sheung Wan for Restorative Care'
                  )}
                </h2>

                <div className="space-y-5 text-sm sm:text-[15px] text-sumi-stone leading-[2.05] tracking-[0.08em]">
                  <p>
                    {language === 'zh-HK'
                      ? '推開新街一號的木門，城市喧囂隨即輕輕退後。杞子性平味甘、滋補而不燥滯，這正是我們看待診療的心意——不求急功近利的猛藥，而透過望聞問切的細微觀察，找出痛症與體質失衡的根本脈絡。'
                      : 'Step inside 1 New Street and leave the urban rush behind. Like the Goji berry—gentle, steady, and never harsh—our clinical approach honors unhurried Four-Examination diagnostics to uncover root patterns.'}
                  </p>
                  <p>
                    {language === 'zh-HK'
                      ? '「一人一方・精準辨證」，在微暖木色與流水聲伴隨下，每位來訪者皆享有充裕的一對一問診時間，讓身心慢慢回到本來從容的自癒節奏。'
                      : 'Guided by “One Patient, One Formula,” every consultation reserves quiet, unhurried time so body and mind can regain their natural rhythm.'}
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.14em] text-sumi hover:text-persimmon border-b border-timber/40 hover:border-persimmon pb-1 transition-colors"
                    >
                      <span>{t.nav.about}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative pb-10 sm:pb-14">
              <div className="group ml-auto w-full sm:w-[84%] aspect-[4/5] overflow-hidden bg-clay">
                <img
                  src={`${import.meta.env.BASE_URL}images/clinic-zen-water.jpg`}
                  alt={
                    language === 'zh-HK'
                      ? '杞子中醫黑陶流水與木百葉光影'
                      : 'Black ceramic water basin and timber light at Great TCM'
                  }
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="group w-[48%] sm:w-[44%] aspect-square p-2 bg-washi -mt-20 sm:-mt-28 ml-auto sm:ml-0 relative z-10">
                <div className="w-full h-full overflow-hidden bg-clay">
                  <img
                    src={`${import.meta.env.BASE_URL}images/clinic-storefront.jpg`}
                    alt={
                      language === 'zh-HK'
                        ? '杞子中醫上環新街門面'
                        : 'Great TCM Clinic Sheung Wan storefront'
                    }
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ACT 3: Seasonal Modalities & Ten Specialties (#ECE5D8 Clay Background) */}
      <section className="py-20 sm:py-32 bg-clay border-y border-hairline">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-20">
            <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-hairline">
              <div className="lg:col-span-6 space-y-3">
                <p className="section-label">
                  {language === 'zh-HK' ? '診療與分科' : 'TREATMENT & SPECIALTIES'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-sumi tracking-[0.16em]">
                  {language === 'zh-HK'
                    ? '辨證論治・標本兼治'
                    : 'Pattern Differentiation · Root & Branch'}
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-sm sm:text-base text-sumi-stone leading-[1.9] tracking-[0.04em]">
                  {language === 'zh-HK'
                    ? '融合傳統內服本草、無痛微針與溫和理筋手法，按身體當下真實反應配伍施治，照應都市人十大常見健康需要。'
                    : 'Integrating customized herbal granules, targeted acupuncture, and gentle structural tuina across ten patient-centered clinical specialties.'}
                </p>
              </div>
            </header>

            {/* Upper Half: 3-Column Core Modalities with Tailored Crop & Hairline Indications */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {coreModalities.map((item) => (
                <article key={item.kanji} className="group flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-washi">
                      <img
                        src={`${import.meta.env.BASE_URL}${item.image}`}
                        alt={pick(item.title)}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${item.objectPosition} wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]`}
                      />
                      <span className="absolute top-4 right-4 px-2 py-2.5 bg-washi/95 border border-hairline font-serif text-xs tracking-[0.2em] text-persimmon tategaki-hero">
                        {language === 'zh-HK' ? item.kanji : item.enNum}
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-sumi">
                        {pick(item.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-sumi-stone leading-[1.85]">
                        {pick(item.desc)}
                      </p>
                    </div>
                  </div>
                  <p className="pt-3 border-t border-hairline text-xs text-sumi-caption tracking-wide">
                    {pick(item.indications)}
                  </p>
                </article>
              ))}
            </div>

            {/* Lower Half: 10 Specialties Minimal Grid (5x2 Desktop / 2x5 Mobile) */}
            <div className="pt-8 border-t border-hairline space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-sumi tracking-[0.14em]">
                  {t.home.specialtiesTitle}
                </h3>
                <Link
                  to="/services"
                  className="text-xs sm:text-sm tracking-wide text-sumi-stone hover:text-persimmon transition-colors"
                >
                  {t.common.viewAll} {t.nav.services} →
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 border-b border-hairline">
                {SPECIALTIES.map((specialty, index) => (
                  <SpecialtyCard key={specialty.id} specialty={specialty} index={index} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ACT 4: Lead Practitioners & Clinical Philosophy */}
      <section className="py-20 sm:py-32">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-3">
                <p className="section-label">
                  {language === 'zh-HK' ? '主理醫師' : 'LEAD PRACTITIONERS'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-sumi tracking-[0.14em]">
                  {t.home.teamTitle}
                </h2>
              </div>
              <Link
                to="/team"
                className="text-xs sm:text-sm tracking-wide text-sumi-stone hover:text-persimmon transition-colors"
              >
                {language === 'zh-HK' ? '檢視完整履歷 →' : 'View Full Profiles →'}
              </Link>
            </div>

            <div className="bg-clay/45 border border-hairline grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-hairline">
              {DOCTORS.map((doc) => (
                <Link
                  key={doc.id}
                  to="/team"
                  className="group p-7 sm:p-10 space-y-6 hover:bg-clay/70 transition-colors block"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 shrink-0 border border-reishi text-reishi bg-washi flex items-center justify-center font-serif text-2xl font-medium">
                      {doc.id === 'lau' ? '劉' : '黃'}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-sumi group-hover:text-persimmon transition-colors">
                        {pick(doc.name)}
                      </h3>
                      <p className="text-xs text-persimmon tracking-wider">{pick(doc.title)}</p>
                    </div>
                  </div>

                  <blockquote className="border-l border-timber pl-4 py-0.5 font-serif text-sm sm:text-base text-sumi leading-[1.9] tracking-[0.06em]">
                    {pick(doc.philosophy)}
                  </blockquote>

                  <p className="text-xs sm:text-sm text-sumi-stone leading-[1.85]">
                    {doc.specialties
                      .slice(0, 4)
                      .map((s) => pick(s))
                      .join(' · ')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ACT 5: 醫道手記 — Journal Editorial List */}
      <section className="py-20 sm:py-28 bg-clay/50 border-y border-hairline">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            <div className="lg:w-[220px] shrink-0 space-y-4">
              <p className="section-label">
                {language === 'zh-HK' ? '醫道手記' : 'JOURNAL'}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-sumi tracking-[0.14em]">
                {language === 'zh-HK' ? '臨床與科普' : 'Cases & Insights'}
              </h2>
              <p className="text-xs text-sumi-stone leading-[1.8]">
                {t.home.casesSubtitle}
              </p>
              <div className="pt-2">
                <Link
                  to="/cases"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm tracking-wide text-sumi hover:text-persimmon border-b border-timber/40 hover:border-persimmon pb-0.5 transition-colors"
                >
                  <span>{t.common.viewAll}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div className="flex-1 w-full divide-y divide-hairline border-y border-hairline">
              {latestJournal.map((item) => {
                const sp = SPECIALTIES.find((s) => s.slug === item.categorySlug);
                const typeText =
                  item.type === 'case' ? t.cases.typeCase : t.cases.typeArticle;

                return (
                  <Link
                    key={item.id}
                    to={`/cases/${item.slug}`}
                    className="group py-6 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 hover:bg-clay/75 transition-colors"
                  >
                    <span className="text-xs text-sumi-caption w-24 shrink-0">
                      {item.publishedAt}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {sp && (
                        <span className="px-2 py-0.5 border border-timber/40 text-[11px] text-timber">
                          {pick(sp.shortTitle)}
                        </span>
                      )}
                      <span className="px-2 py-0.5 border border-persimmon/40 text-[11px] text-persimmon">
                        {typeText}
                      </span>
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-medium text-sumi group-hover:text-persimmon group-hover:translate-x-1.5 transition-all duration-300 leading-snug flex-1">
                      {pick(item.title)}
                    </h3>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ACT 6: Patient Real Stories + Asymmetrical Sheung Wan Visit Guide */}
      <section className="py-20 sm:py-32 bg-washi">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20 sm:space-y-24">
            {/* Patient Real Stories */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <SectionHeader
                  align="left"
                  eyebrow={language === 'zh-HK' ? '患者真實口碑' : 'PATIENT STORIES'}
                  title={t.home.reviewsTitle}
                  subtitle={t.home.reviewsSubtitle}
                />
                <Link
                  to="/reviews"
                  className="text-xs sm:text-sm tracking-wide text-sumi-stone hover:text-persimmon shrink-0 mb-12"
                >
                  {language === 'zh-HK' ? '瀏覽全部口碑 →' : 'View All Reviews →'}
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 border-b border-hairline">
                {displayedReviews.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
            </div>

            {/* Independent Washi-Paper Sheung Wan Visit Guide (Asymmetrical Print Spec Table) */}
            <div className="pt-14 sm:pt-16 border-t border-hairline grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-12 items-start">
              {/* Left Column: Address Focus & Primary Google Maps CTA */}
              <div className="space-y-5">
                <p className="section-label">
                  {language === 'zh-HK' ? '上環到診指引' : 'VISITING THE CLINIC'}
                </p>
                <div className="space-y-2.5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-sumi tracking-[0.16em] leading-snug">
                    {pick(CLINIC_INFO.address)}
                  </h2>
                  <p className="text-sm text-sumi-stone leading-[1.85]">
                    {language === 'zh-HK'
                      ? '上環鬧中取靜一隅，步行即達'
                      : 'A serene sanctuary in Sheung Wan, minutes away on foot'}
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={CLINIC_INFO.googleMapsShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-xs sm:text-sm tracking-[0.16em] transition-colors min-h-[44px]"
                  >
                    {language === 'zh-HK'
                      ? '開啟 Google Maps 導航 ↗'
                      : 'Open Google Maps ↗'}
                  </a>
                </div>
              </div>

              {/* Right Column: kiyasuya-style 1px Hairline Spec Table */}
              <dl className="divide-y divide-hairline border-y border-hairline">
                {visitSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
                  >
                    <dt className="w-28 sm:w-36 shrink-0 text-xs sm:text-sm tracking-[0.12em] text-sumi-stone">
                      {spec.label}
                    </dt>
                    <dd className="text-sm text-sumi leading-[1.85] flex-1 text-pretty">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
