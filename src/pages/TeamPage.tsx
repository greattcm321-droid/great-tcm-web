import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import { DOCTORS } from '../data/doctors';
import { CLINICAL_CASES } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const TeamPage: React.FC = () => {
  const { language, t, pick } = useLanguage();

  useSEO({
    title:
      language === 'zh-HK'
        ? '醫師團隊｜劉毅聰、黃歷恒香港註冊中醫師 – 杞子中醫診所 Great TCM'
        : 'Practitioners｜Dr. Lau Ngai Chung & Dr. Wong Lik Hang – Great TCM',
    description:
      language === 'zh-HK'
        ? '認識杞子中醫診所香港註冊中醫師團隊：創辦人劉毅聰醫師（註冊編號 009906）及駐診醫師黃歷恒醫師，均畢業於香港大學中醫學院。'
        : 'Meet our HKU-trained Registered Chinese Medicine Practitioners at Great TCM Clinic in Sheung Wan.',
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '香港中醫藥管理委員會註冊全科醫師' : 'REGISTERED PRACTITIONERS'}
          title={t.home.teamTitle}
          subtitle={
            language === 'zh-HK'
              ? '每位醫師均擁有香港大學中醫學專業訓練及豐富臨床經驗，堅持細心問診與個人化精準施治。'
              : 'Our HKU-trained Registered CMPs provide unhurried, individualized consultations rooted in clinical precision.'
          }
        />

        <div className="space-y-8">
          {DOCTORS.map((doc) => {
            const docCases = CLINICAL_CASES.filter((c) => c.doctorId === doc.id);

            return (
              <section
                key={doc.id}
                id={`doctor-${doc.id}`}
                className="bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-8 lg:p-10 shadow-paper neo-corner-frame"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Badge / Profile Card */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="bg-rice-secondary/85 border border-rice-border rounded-2xl p-6 text-center space-y-3">
                      <div
                        className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center font-serif text-3xl font-bold text-white shadow-sm ${
                          doc.accentColor === 'pine' ? 'bg-pine' : 'bg-goji'
                        }`}
                      >
                        {doc.id === 'lau' ? '劉' : '黃'}
                      </div>
                      <div>
                        <span className="inline-block px-3 py-0.5 rounded-full bg-bronze-tint text-pine text-xs font-semibold border border-bronze/30">
                          {pick(doc.title)}
                        </span>
                        <h2 className="font-serif text-2xl font-bold text-pine mt-2">
                          {pick(doc.name)}
                        </h2>
                        <p className="text-xs text-ink-caption mt-1">{pick(doc.registration)}</p>
                      </div>

                      <div className="pt-2">
                        <a
                          href={buildBookingWhatsAppUrl({
                            language,
                            doctorName: pick(doc.name),
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-medium transition-colors shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>
                            {language === 'zh-HK'
                              ? `WhatsApp 預約${doc.id === 'lau' ? '劉' : '黃'}醫師`
                              : `Book ${doc.id === 'lau' ? 'Dr. Lau' : 'Dr. Wong'}`}
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Detailed Credentials */}
                  <div className="lg:col-span-8 space-y-6">
                    <blockquote className="bg-pine-tint/70 border-l-4 border-pine px-5 py-4 rounded-r-xl font-serif text-sm sm:text-base text-pine leading-relaxed">
                      {pick(doc.philosophy)}
                    </blockquote>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {pick(doc.bio)}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-goji mb-3">
                          <BookOpen className="w-4 h-4" />
                          <span>{language === 'zh-HK' ? '學歷及專業資格' : 'Education & Credentials'}</span>
                        </h3>
                        <ul className="space-y-2 text-sm text-ink">
                          {doc.education.map((edu, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Award className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                              <span>{pick(edu)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-goji mb-3">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{language === 'zh-HK' ? '重點診療領域' : 'Clinical Focus'}</span>
                        </h3>
                        <ul className="space-y-2 text-sm text-ink">
                          {doc.specialties.map((sp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-pine shrink-0 mt-2" />
                              <span>{pick(sp)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {docCases.length > 0 && (
                      <div className="pt-4 border-t border-rice-border">
                        <p className="text-xs font-semibold text-ink-caption mb-2.5 inline-flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-bronze" />
                          <span>
                            {language === 'zh-HK' ? '主理臨床病案紀錄' : 'Documented Clinical Cases'}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {docCases.map((c) => (
                            <Link
                              key={c.id}
                              to={`/cases/${c.slug}`}
                              className="px-3 py-1.5 rounded-lg bg-rice hover:bg-pine-tint border border-rice-border text-xs font-medium text-pine transition-colors"
                            >
                              {pick(c.title)} →
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
