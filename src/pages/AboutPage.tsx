import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinic';
import { formatSpecialtyNumeral } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';

export const AboutPage: React.FC = () => {
  const { language, pick } = useLanguage();

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '關於杞子中醫｜上環診所理念與應診流程 – 杞子中醫診所 Great TCM'
        : 'About Great TCM｜Philosophy & Consultation Journey',
    description:
      language === 'zh-HK'
        ? '了解杞子中醫診所的命名初心、「一人一方」辨證理念，以及上環診所四步診療體驗與中藥安全標準。'
        : 'Learn about Great TCM Clinic in Sheung Wan, our individualized diagnostic philosophy, and our 4-step consultation flow.',
    canonicalPath: '/about',
  });

  const steps = [
    {
      title: language === 'zh-HK' ? '預約登記' : 'Easy Scheduling',
      desc:
        language === 'zh-HK'
          ? '透過 WhatsApp 或網站預約頁揀選合適醫師及時段，初診建議預留約 30–40 分鐘。'
          : 'Reserve via WhatsApp or our booking page; allow 30–40 mins for an unhurried initial consultation.',
    },
    {
      title: language === 'zh-HK' ? '四診合參望聞問切' : 'Four-Examination Assessment',
      desc:
        language === 'zh-HK'
          ? '註冊中醫師詳細了解作息、飲食、情緒、舌象與脈象，不急於開藥而先釐清根本成因。'
          : 'Registered CMPs evaluate pulse, tongue, sleep, stress, and medical history to pinpoint root imbalances.',
    },
    {
      title: language === 'zh-HK' ? '一人一方精準施治' : 'Tailored Modalities & Herbs',
      desc:
        language === 'zh-HK'
          ? '按體質配搭針灸、理筋正骨、艾灸或即沖濃縮中藥顆粒，減輕身體負擔並兼顧便利性。'
          : 'Targeted acupuncture, structural tuina, moxibustion, or GMP concentrated herbal granules customized for you.',
    },
    {
      title: language === 'zh-HK' ? '戒口指引與覆診追蹤' : 'Follow-Up & Lifestyle Care',
      desc:
        language === 'zh-HK'
          ? '提供具體飲食用藥禁忌、穴位按壓或伸展動作建議，隨身體改善進度逐步微調處方。'
          : 'Receive clear dietary notes, home acupressure tips, and adaptive prescription adjustments as you recover.',
    },
  ];

  const standards = [
    language === 'zh-HK'
      ? '嚴選符合香港及國際 GMP 安全檢驗標準之濃縮中藥顆粒，免煎即溶，獨立封裝便於攜帶。'
      : 'GMP-certified concentrated herbal granules tested for heavy metals and pesticide safety—convenient and hygienic.',
    language === 'zh-HK'
      ? '針灸一律採用即棄式獨立無菌針具，絕不重用；治療床鋪每次更換清潔。'
      : 'Strictly single-use sterile acupuncture needles and freshly sanitized treatment bedding for every patient.',
    language === 'zh-HK'
      ? '注重中西藥物相互作用審查，正服用西藥或準備接受手術／試管療程者均可預先評估配搭。'
      : 'Careful review of herb-drug interactions for patients on chronic Western medications or fertility protocols.',
  ];

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-24 sm:space-y-32">
        {/* Intro with Staggered Photos & Vertical Title Accent */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <p className="section-label">
              {language === 'zh-HK' ? '關於我們・上環新街一號' : 'ABOUT GREAT TCM'}
            </p>

            <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
              <h1 className="tategaki font-serif text-3xl sm:text-4xl font-medium text-sumi tracking-[0.22em] leading-[1.9] shrink-0">
                {language === 'zh-HK' ? (
                  <>
                    上環一隅
                    <br />
                    靜候疲憊歸心
                  </>
                ) : (
                  'Classical TCM Rooted in Calm Modern Care'
                )}
              </h1>

              <div className="space-y-5 text-sm sm:text-[15px] text-sumi-stone leading-[2.05] tracking-[0.06em]">
                <p>
                  {language === 'zh-HK'
                    ? '「杞子中醫 Great TCM」紮根香港上環新街，我們希望打破大眾對傳統中醫館昏暗急促的印象。以溫潤木色與生宣和紙調性打造恬靜診室，讓每一位前來尋求痛症舒緩或體質調理的訪客，都能在放鬆的氛圍中與醫師從容對談。'
                    : 'Nestled on New Street in Sheung Wan, Great TCM replaces rushed appointments with a serene washi-and-timber sanctuary where practitioners listen closely and address root causes.'}
                </p>
                <p>
                  {language === 'zh-HK'
                    ? '一粒小小杞子，既可入湯亦可入藥，性平滋補而不峻猛——這正是我們的診療態度：重視「一人一方・辨證論治」，在精準消除痛症與頑疾的同時，穩步扶正固本。'
                    : 'Inspired by the Goji berry—gentle yet deeply restorative—our clinical philosophy pairs accurate pattern differentiation with practical prescriptions tailored to Hong Kong life.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="relative pb-10">
              <div className="group ml-auto w-full sm:w-[88%] aspect-[4/3] overflow-hidden bg-clay">
                <img
                  src={`${import.meta.env.BASE_URL}images/clinic-storefront.jpg`}
                  alt={CLINIC_INFO.brandZh}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="group w-[44%] aspect-square p-2 bg-washi -mt-16 sm:-mt-20 ml-auto sm:ml-0 relative z-10">
                <div className="w-full h-full overflow-hidden bg-clay">
                  <img
                    src={`${import.meta.env.BASE_URL}images/clinic-zen-water.jpg`}
                    alt={
                      language === 'zh-HK'
                        ? '診所內黑陶流水景緻'
                        : 'Clinic ceramic water detail'
                    }
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover wabi-photo transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
            <div className="text-xs text-sumi-caption flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-hairline pt-3">
              <span className="text-sumi font-medium">{pick(CLINIC_INFO.address)}</span>
              <span>{pick(CLINIC_INFO.hours.summary)}</span>
            </div>
          </div>
        </section>

        {/* 4-Step Flow (Fast Inner-Page Reveal) */}
        <Reveal speed="fast">
          <section>
            <SectionHeader
              eyebrow={language === 'zh-HK' ? '應診流程' : 'CONSULTATION FLOW'}
              title={
                language === 'zh-HK'
                  ? '四步走過安心透明的診療體驗'
                  : 'A Clear Four-Step Consultation Journey'
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-hairline">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="py-7 sm:py-9 px-1 sm:px-5 border-t border-hairline space-y-3"
                >
                  <span className="block font-serif text-xs sm:text-sm font-medium tracking-[0.2em] text-persimmon">
                    {formatSpecialtyNumeral(idx, language)}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-sumi">{step.title}</h3>
                  <p className="text-sm text-sumi-stone leading-[1.9]">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Safety & Standards */}
        <Reveal speed="fast">
          <section className="bg-clay border border-hairline p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <p className="section-label">
                  {language === 'zh-HK' ? '用藥與衛生' : 'CLINICAL STANDARDS'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-sumi">
                  {language === 'zh-HK'
                    ? '用藥與衛生標準：令你安心的細節'
                    : 'Hygiene & Herbal Quality Standards'}
                </h2>
                <ul className="divide-y divide-hairline border-y border-hairline">
                  {standards.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-4 text-sm sm:text-base text-sumi-stone leading-[1.9] flex items-start gap-3"
                    >
                      <span className="font-serif text-xs font-medium text-persimmon mt-1.5">
                        {formatSpecialtyNumeral(idx, language)}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-washi border border-hairline p-6 sm:p-8 space-y-5">
                <h3 className="font-serif text-xl font-medium text-sumi">
                  {language === 'zh-HK' ? '準備好預約你的調理方案？' : 'Ready for Your Visit?'}
                </h3>
                <p className="text-sm text-sumi-stone leading-[1.9]">
                  {language === 'zh-HK'
                    ? '歡迎先瀏覽十大專科或直接透過 WhatsApp 告訴我們你最困擾的症狀，我們會為你安排最合適的註冊中醫師。'
                    : 'Explore our 10 specialties or message us on WhatsApp with your main concern so we can match you with the ideal practitioner.'}
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <a
                    href={buildBookingWhatsAppUrl({ language })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-sm tracking-[0.14em] transition-colors min-h-[44px]"
                  >
                    {language === 'zh-HK' ? 'WhatsApp 查詢預約' : 'Book via WhatsApp'}
                  </a>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center px-5 py-3 border border-hairline hover:border-sumi text-sumi-stone hover:text-sumi text-sm transition-colors min-h-[44px]"
                  >
                    {language === 'zh-HK' ? '查看分科與療程 →' : 'View Specialties →'}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
};
