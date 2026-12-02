import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SPECIALTIES } from '../data/specialties';
import { DOCTORS } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const ServicesPage: React.FC = () => {
  const { language, t, pick } = useLanguage();

  useSEO({
    title:
      language === 'zh-HK'
        ? '分科與療程｜八大患者導向專科 – 杞子中醫診所 Great TCM'
        : 'Specialties & Treatments｜Great TCM Clinic Sheung Wan',
    description:
      language === 'zh-HK'
        ? '涵蓋傷科針灸痛症、濕疹皮膚、婦科調經、男女備孕、腸胃消化、失眠情志、兒少體質及腫瘤術後調養八大專科。'
        : 'Explore 8 TCM specialties at Great TCM: Acupuncture & Pain, Dermatology, Gynecology, Fertility, Digestive, Sleep, Pediatrics, and Internal Medicine.',
  });

  const modalitiesOverview = [
    {
      title: { zh: '精準針灸與溫灸', en: 'Acupuncture & Moxibustion' },
      desc: {
        zh: '調節經絡氣血與筋膜張力，緩解急慢性痛症、失眠焦慮及婦科宮寒。',
        en: 'Modulates meridian flow and myofascial tension for pain relief, sleep balance, and uterine warming.',
      },
    },
    {
      title: { zh: '跌打正骨理筋', en: 'Structural Tuina & Orthopedics' },
      desc: {
        zh: '以溫和有序手法理順關節錯縫與肌肉結節，改善網球肘、脊柱側彎與頸腰痛。',
        en: 'Gentle biomechanical alignment and soft-tissue release for neck, spine, and sports injuries.',
      },
    },
    {
      title: { zh: '一人一方濃縮中藥', en: 'Customized Herbal Granules' },
      desc: {
        zh: '根據舌脈辨證處方 GMP 濃縮顆粒，直擊濕疹、脾胃失調、久咳及體虛根源。',
        en: 'GMP concentrated granules compounded per visit for eczema, gut health, cycle care, and vitality.',
      },
    },
    {
      title: { zh: '拔罐與天灸治未病', en: 'Cupping & Seasonal Tianjiu' },
      desc: {
        zh: '配合拔罐祛瘀濕及三伏／三九天灸貼藥，幫助鼻敏感及易倦體質扶陽固本。',
        en: 'Cupping for localized stagnation plus needle-free Tianjiu seasonal patches for respiratory resilience.',
      },
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '症狀導向診療矩陣' : 'SYMPTOM-DRIVEN CARE'}
          title={
            language === 'zh-HK' ? '分科與療程全覽' : 'Specialties & Therapeutic Modalities'
          }
          subtitle={
            language === 'zh-HK'
              ? '點選最貼近你目前不適的專科，即可查看主治症狀、診所治療方法、主診醫師及相關臨床病案。'
              : 'Browse by your symptoms to explore our treatment methods, assigned practitioners, and real clinical cases.'
          }
        />

        {/* Quick Jump Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {SPECIALTIES.map((sp) => (
            <a
              key={sp.id}
              href={`#${sp.slug}`}
              className="px-3.5 py-2 rounded-full bg-white border border-rice-border hover:border-goji hover:text-goji text-xs sm:text-sm font-medium text-pine transition-colors shadow-sm"
            >
              {pick(sp.shortTitle)}
            </a>
          ))}
        </div>

        {/* 4 Therapy Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modalitiesOverview.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-rice-secondary/90 border border-rice-border rounded-2xl p-5 space-y-2"
            >
              <span className="text-xs font-bold text-bronze">0{idx + 1}</span>
              <h3 className="font-serif text-lg font-bold text-pine">{pick(pillar.title)}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{pick(pillar.desc)}</p>
            </div>
          ))}
        </div>

        {/* 8 Detailed Specialty Blocks */}
        <div className="space-y-8">
          {SPECIALTIES.map((sp, index) => {
            const assignedDoctors = DOCTORS.filter((d) => sp.doctorIds.includes(d.id));

            return (
              <section
                key={sp.id}
                id={sp.slug}
                className="scroll-mt-32 bg-white/90 border border-rice-border rounded-3xl p-6 sm:p-8 lg:p-10 shadow-paper neo-corner-frame"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-md bg-pine text-white text-xs font-semibold">
                        0{index + 1}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-pine">
                        {pick(sp.title)}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {pick(sp.summary)}
                    </p>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-goji mb-2.5">
                        {language === 'zh-HK' ? '常見適用症狀' : 'Common Symptoms Addressed'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {sp.symptoms.map((sym, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 rounded-full bg-rice text-ink text-xs sm:text-sm border border-rice-border"
                          >
                            {pick(sym)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-rice-secondary/70 border border-rice-border rounded-2xl p-5 sm:p-6 space-y-5">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-pine mb-2.5">
                        {language === 'zh-HK' ? '核心治療方式' : 'Treatment Modalities'}
                      </h3>
                      <ul className="space-y-2">
                        {sp.modalities.map((mod, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-ink">
                            <Check className="w-4 h-4 text-goji shrink-0" />
                            <span>{pick(mod)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-rice-border">
                      <p className="text-xs text-ink-caption mb-1.5">{t.common.attendingDoctor}</p>
                      <div className="flex flex-wrap gap-2">
                        {assignedDoctors.map((doc) => (
                          <Link
                            key={doc.id}
                            to="/team"
                            className="px-2.5 py-1 rounded-md bg-white border border-rice-border text-xs font-medium text-pine hover:border-bronze"
                          >
                            {pick(doc.name)}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-2.5">
                      <a
                        href={buildBookingWhatsAppUrl({
                          language,
                          specialtyName: pick(sp.title),
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-goji hover:bg-goji-dark text-white text-xs sm:text-sm font-medium transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.common.whatsappBook}</span>
                      </a>
                      <Link
                        to={`/cases?specialty=${sp.id}`}
                        className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl border border-pine text-pine hover:bg-pine-tint text-xs sm:text-sm font-medium transition-colors"
                      >
                        <span>{t.common.relatedCases}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <p className="text-xs text-center text-ink-caption">{t.common.disclaimerShort}</p>
      </div>
    </div>
  );
};
