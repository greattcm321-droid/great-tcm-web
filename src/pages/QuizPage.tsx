import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CONSTITUTION_PROFILES,
  QUIZ_QUESTIONS,
  evaluateConstitutionQuiz,
} from '../data/quiz';
import { SHOP_PRODUCTS } from '../data/products';
import { getSpecialtyById } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildBookingWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const QuizPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  useSEO({
    title:
      language === 'zh-HK'
        ? '3分鐘中醫體質分析問卷｜杞子中醫診所 Great TCM'
        : 'Body Constitution Quiz｜Great TCM Clinic',
    description:
      language === 'zh-HK'
        ? '透過 5 條生活與身體徵狀問題，快速評估氣虛、陽虛、陰虛、痰濕、濕熱或氣鬱體質傾向，並獲取專屬養生茶與飲食建議。'
        : 'Complete a quick 5-question TCM body constitution quiz to receive dietary tips and herbal tea pairing recommendations.',
  });

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const evaluation = useMemo(() => {
    if (!showResult) return null;
    return evaluateConstitutionQuiz(answers, QUIZ_QUESTIONS);
  }, [answers, showResult]);

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleReset = () => {
    setAnswers({});
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const recommendedProduct = evaluation
    ? SHOP_PRODUCTS.find((p) => p.id === evaluation.primary.recommendedProductId)
    : undefined;

  const recommendedSpecialty = evaluation
    ? getSpecialtyById(evaluation.primary.recommendedSpecialtyId)
    : undefined;

  return (
    <div className="py-14 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '居家自我體質檢視' : 'SELF-ASSESSMENT'}
          title={language === 'zh-HK' ? '中醫體質分析測試' : 'TCM Body Constitution Quiz'}
          subtitle={
            language === 'zh-HK'
              ? '根據你過去三個月的真實狀態作答（共 5 題），即時了解主導體質傾向、日常食療建議及推薦茶飲。'
              : 'Answer 5 concise questions based on your past 3 months to discover your primary constitution and personalized care tips.'
          }
        />

        {!showResult ? (
          <div className="space-y-10">
            {/* Minimal Progress Strip */}
            <div className="border-y border-rice-border py-4 flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm tracking-wide text-ink-muted">
                {language === 'zh-HK'
                  ? `進度 ${answeredCount} / ${QUIZ_QUESTIONS.length}`
                  : `Progress ${answeredCount} / ${QUIZ_QUESTIONS.length}`}
              </span>
              <div className="flex-1 max-w-xs h-1 bg-rice-secondary overflow-hidden">
                <div
                  className="h-full bg-amberwarm transition-all duration-300"
                  style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="divide-y divide-rice-border border-b border-rice-border">
              {QUIZ_QUESTIONS.map((q, index) => (
                <section key={q.id} className="py-8 space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.2em] text-amberwarm">
                      0{index + 1} · {pick(q.category)}
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl font-medium text-ink">
                      {pick(q.question)}
                    </h2>
                  </div>

                  <div className="space-y-2.5">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.id)}
                          className={`w-full text-left px-4 py-3.5 border text-sm transition-colors flex items-center justify-between gap-3 min-h-[44px] ${
                            selected
                              ? 'bg-rice-secondary border-amberwarm text-ink font-medium'
                              : 'bg-rice border-rice-border text-ink-muted hover:border-ink hover:text-ink'
                          }`}
                        >
                          <span>{pick(opt.label)}</span>
                          <span className="text-xs text-amberwarm shrink-0">
                            {selected ? '✓' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => {
                  setShowResult(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-8 py-4 bg-ink hover:bg-amberwarm disabled:opacity-40 text-rice text-sm tracking-[0.14em] transition-colors min-h-[48px]"
              >
                {language === 'zh-HK' ? '查看我的體質分析結果' : 'Reveal My Constitution Result'}
              </button>
            </div>
          </div>
        ) : (
          evaluation && (
            <div className="space-y-10">
              {/* Primary Result Block */}
              <div className="border-t border-b border-rice-border py-8 space-y-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rice-border pb-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-amberwarm">
                      {language === 'zh-HK' ? '主要體質傾向' : 'PRIMARY CONSTITUTION'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink mt-1.5">
                      {pick(evaluation.primary.name)}
                    </h2>
                    <p className="text-sm text-ink-muted mt-1">
                      {pick(evaluation.primary.tagline)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 border border-rice-border hover:border-ink text-xs text-ink-muted hover:text-ink transition-colors min-h-[40px]"
                  >
                    {language === 'zh-HK' ? '重新測試' : 'Retake Quiz'}
                  </button>
                </div>

                <p className="text-sm sm:text-base text-ink-muted leading-[1.85]">
                  {pick(evaluation.primary.description)}
                </p>

                {evaluation.secondary &&
                  evaluation.secondary.key !== evaluation.primary.key && (
                    <div className="border-l-2 border-amberwarm pl-4 py-1 text-xs sm:text-sm text-ink-muted">
                      <span className="font-medium text-ink">
                        {language === 'zh-HK' ? '兼夾傾向：' : 'Secondary Tendency: '}
                      </span>
                      {pick(evaluation.secondary.name)} — {pick(evaluation.secondary.tagline)}
                    </div>
                  )}

                {/* Minimal Score Breakdown */}
                <div className="space-y-3 pt-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-caption">
                    {language === 'zh-HK' ? '體質分數分佈' : 'Constitution Score Breakdown'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {evaluation.scores.slice(0, 6).map((item) => {
                      const prof = CONSTITUTION_PROFILES[item.key];
                      const pct = Math.min(100, Math.round((item.score / 14) * 100));
                      return (
                        <div key={item.key} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-ink">{pick(prof.name)}</span>
                            <span className="text-ink-caption">{item.score}</span>
                          </div>
                          <div className="h-1 bg-rice-secondary overflow-hidden">
                            <div
                              className={`h-full ${
                                item.key === evaluation.primary.key
                                  ? 'bg-amberwarm'
                                  : 'bg-ink/35'
                              }`}
                              style={{ width: `${Math.max(8, pct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Diet & Lifestyle */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-rice-border">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {language === 'zh-HK' ? '日常飲食宜忌' : 'Dietary Guidance'}
                    </h3>
                    <p className="text-sm text-ink-muted leading-[1.8]">
                      {pick(evaluation.primary.dietAdvice)}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {language === 'zh-HK' ? '起居作息配合' : 'Lifestyle & Care'}
                    </h3>
                    <p className="text-sm text-ink-muted leading-[1.8]">
                      {pick(evaluation.primary.lifestyleAdvice)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Matched Shop Item & Consultation CTA */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recommendedProduct && (
                  <div className="bg-rice-secondary border border-rice-border p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-2">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-amberwarm">
                        {language === 'zh-HK' ? '配對杞子商店茶飲' : 'MATCHED GOJI SHOP BLEND'}
                      </p>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {pick(recommendedProduct.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted">
                        {pick(recommendedProduct.subtitle)}
                      </p>
                      <p className="text-xs text-ink-caption pt-1">
                        {pick(recommendedProduct.ingredients)}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-rice-border flex items-center justify-between">
                      <span className="font-serif text-lg text-ink">
                        HK${recommendedProduct.priceHkd}
                      </span>
                      <Link
                        to={`/shop?highlight=${recommendedProduct.id}`}
                        className="text-sm text-ink hover:text-amberwarm transition-colors"
                      >
                        {language === 'zh-HK' ? '前往杞子商店 →' : 'View in Shop →'}
                      </Link>
                    </div>
                  </div>
                )}

                <div className="border border-rice-border p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-caption">
                      {language === 'zh-HK' ? '一對一面診辨證' : 'CLINICAL FOLLOW-UP'}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {language === 'zh-HK'
                        ? '希望由註冊中醫師作詳細把脈評估？'
                        : 'Want an In-Person Registered CMP Evaluation?'}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted leading-[1.8]">
                      {language === 'zh-HK'
                        ? '線上測試僅供方向參考。歡迎把結果傳送至 WhatsApp，由註冊醫師為你安排對證調理。'
                        : 'Send your quiz summary via WhatsApp to consult our Registered CMPs.'}
                    </p>
                  </div>
                  <a
                    href={buildBookingWhatsAppUrl({
                      language,
                      specialtyName: recommendedSpecialty
                        ? pick(recommendedSpecialty.title)
                        : undefined,
                      notes:
                        language === 'zh-HK'
                          ? `剛完成體質分析，結果偏向【${pick(evaluation.primary.name)}】，想查詢合適調理方案。`
                          : `Completed the body quiz (result: ${pick(evaluation.primary.name)}). Looking for consultation advice.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3.5 bg-ink hover:bg-amberwarm text-rice text-sm tracking-wider transition-colors min-h-[44px]"
                  >
                    {language === 'zh-HK'
                      ? '帶測試結果 WhatsApp 預約'
                      : 'Send Quiz Result via WhatsApp'}
                  </a>
                </div>
              </div>

              <p className="text-xs text-center text-ink-caption">{t.common.disclaimerShort}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
