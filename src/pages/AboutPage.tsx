import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartPulse, Leaf, ShieldCheck, Stethoscope } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const AboutPage: React.FC = () => {
  const { language, pick } = useLanguage();

  useSEO({
    title:
      language === 'zh-HK'
        ? '關於杞子中醫｜上環診所理念與應診流程 – 杞子中醫診所 Great TCM'
        : 'About Great TCM｜Philosophy & Consultation Journey',
    description:
      language === 'zh-HK'
        ? '了解杞子中醫診所的命名初心、「一人一方」辨證理念，以及上環診所四步診療體驗與中藥安全標準。'
        : 'Learn about Great TCM Clinic in Sheung Wan, our individualized diagnostic philosophy, and our 4-step consultation flow.',
  });

  const steps = [
    {
      num: '01',
      title: language === 'zh-HK' ? '預約登記' : 'Easy Scheduling',
      desc:
        language === 'zh-HK'
          ? '透過 WhatsApp 或網站預約頁揀選合適醫師及時段，初診建議預留約 30–40 分鐘。'
          : 'Reserve via WhatsApp or our booking page; allow 30–40 mins for an unhurried initial consultation.',
      icon: HeartPulse,
    },
    {
      num: '02',
      title: language === 'zh-HK' ? '四診合參望聞問切' : 'Four-Examination Assessment',
      desc:
        language === 'zh-HK'
          ? '註冊中醫師詳細了解作息、飲食、情緒、舌象與脈象，不急於開藥而先釐清根本成因。'
          : 'Registered CMPs evaluate pulse, tongue, sleep, stress, and medical history to pinpoint root imbalances.',
      icon: Stethoscope,
    },
    {
      num: '03',
      title: language === 'zh-HK' ? '一人一方精準施治' : 'Tailored Modalities & Herbs',
      desc:
        language === 'zh-HK'
          ? '按體質配搭針灸、理筋正骨、艾灸或即沖濃縮中藥顆粒，減輕身體負擔並兼顧便利性。'
          : 'Targeted acupuncture, structural tuina, moxibustion, or GMP concentrated herbal granules customized for you.',
      icon: Leaf,
    },
    {
      num: '04',
      title: language === 'zh-HK' ? '戒口指引與覆診追蹤' : 'Follow-Up & Lifestyle Care',
      desc:
        language === 'zh-HK'
          ? '提供具體飲食用藥禁忌、穴位按壓或伸展動作建議，隨身體改善進度逐步微調處方。'
          : 'Receive clear dietary notes, home acupressure tips, and adaptive prescription adjustments as you recover.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-pine-tint text-pine text-xs font-semibold tracking-widest">
              {language === 'zh-HK' ? '關於我們・上環新街一號' : 'ABOUT GREAT TCM'}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-pine leading-snug">
              {language === 'zh-HK'
                ? '傳承古法，調和身心——城市裏的一方寧靜醫館'
                : 'Classical TCM Rooted in Calm, Attentive Modern Care'}
            </h1>
            <p className="text-base text-ink-muted leading-relaxed">
              {language === 'zh-HK'
                ? '「杞子中醫 Great TCM」紮根香港上環新街，我們希望打破大眾對傳統中醫館昏暗急促的印象。以溫潤原木與米白宣紙色調打造恬靜診室，讓每一位前來尋求痛症舒緩或體質調理的患者，都能在放鬆的氛圍中與醫師從容對談。'
                : 'Nestled on New Street in Sheung Wan, Great TCM replaces rushed appointments with a warm, serene Neo-Chinese sanctuary where practitioners take time to listen closely and address root causes.'}
            </p>
            <p className="text-base text-ink-muted leading-relaxed">
              {language === 'zh-HK'
                ? '一粒小小杞子，既可入湯亦可入藥，性平滋補而不峻猛——這正是我們的診療態度：重視「一人一方・辨證論治」，在精準消除痛症與頑疾的同時，穩步扶正固本。'
                : 'Inspired by the Goji berry—gentle yet deeply restorative—our clinical philosophy pairs accurate pattern differentiation with practical prescriptions tailored to busy Hong Kong lifestyles.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/90 border border-rice-border rounded-3xl p-6 shadow-paper neo-corner-frame space-y-4">
              <img
                src={`${import.meta.env.BASE_URL}images/clinic-sanctuary.svg`}
                alt={CLINIC_INFO.brandZh}
                className="w-full h-auto rounded-2xl"
              />
              <div className="text-sm text-ink-muted space-y-1.5 pt-1">
                <p className="font-semibold text-pine">{pick(CLINIC_INFO.address)}</p>
                <p>{pick(CLINIC_INFO.mtrHint)}</p>
                <p>{pick(CLINIC_INFO.hours.summary)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Flow */}
        <section>
          <SectionHeader
            eyebrow={language === 'zh-HK' ? '應診流程' : 'CONSULTATION FLOW'}
            title={
              language === 'zh-HK'
                ? '四步走過安心透明的診療體驗'
                : 'A Clear Four-Step Consultation Journey'
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-white/90 border border-rice-border rounded-2xl p-6 shadow-paper flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-2xl font-bold text-bronze">{step.num}</span>
                      <div className="w-10 h-10 rounded-xl bg-pine-tint text-pine flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-pine mb-2">{step.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Safety & Standards */}
        <section className="bg-rice-secondary/80 border border-rice-border rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-pine">
                {language === 'zh-HK'
                  ? '用藥與衛生標準：令你安心的細節'
                  : 'Hygiene & Herbal Quality Standards'}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-ink-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pine shrink-0 mt-0.5" />
                  <span>
                    {language === 'zh-HK'
                      ? '嚴選符合香港及國際 GMP 安全檢驗標準之濃縮中藥顆粒，免煎即溶，獨立封裝便於攜帶。'
                      : 'GMP-certified concentrated herbal granules tested for heavy metals and pesticide safety—convenient and hygienic.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pine shrink-0 mt-0.5" />
                  <span>
                    {language === 'zh-HK'
                      ? '針灸一律採用即棄式獨立無菌針具，絕不重用；治療床鋪每次更換清潔。'
                      : 'Strictly single-use sterile acupuncture needles and freshly sanitized treatment bedding for every patient.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pine shrink-0 mt-0.5" />
                  <span>
                    {language === 'zh-HK'
                      ? '注重中西藥物相互作用審查，正服用西藥或準備接受手術／試管療程者均可預先評估配搭。'
                      : 'Careful review of herb-drug interactions for patients on chronic Western medications or fertility protocols.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white/90 border border-rice-border rounded-2xl p-6 space-y-4">
              <h3 className="font-serif text-xl font-bold text-pine">
                {language === 'zh-HK' ? '準備好預約你的調理方案？' : 'Ready for Your Visit?'}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {language === 'zh-HK'
                  ? '歡迎先瀏覽八大分科或直接透過 WhatsApp 告訴我們你最困擾的症狀，我們會為你安排最合適的註冊中醫師。'
                  : 'Explore our 8 specialties or message us on WhatsApp with your main concern so we can match you with the ideal practitioner.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildBookingWhatsAppUrl({ language })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-medium transition-colors"
                >
                  {language === 'zh-HK' ? 'WhatsApp 查詢預約' : 'Book via WhatsApp'}
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-pine text-pine hover:bg-pine-tint text-sm font-medium transition-colors"
                >
                  <span>{language === 'zh-HK' ? '查看分科與療程' : 'View Specialties'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
