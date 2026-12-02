import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Coffee, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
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
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
          <div className="space-y-6">
            {/* Progress */}
            <div className="bg-white/90 border border-rice-border rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm">
              <span className="text-xs sm:text-sm font-medium text-pine">
                {language === 'zh-HK'
                  ? `已完成 ${answeredCount} / ${QUIZ_QUESTIONS.length} 題`
                  : `Completed ${answeredCount} / ${QUIZ_QUESTIONS.length}`}
              </span>
              <div className="flex-1 max-w-xs h-2 rounded-full bg-rice-secondary overflow-hidden">
                <div
                  className="h-full bg-pine transition-all duration-300"
                  style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {QUIZ_QUESTIONS.map((q, index) => (
              <section
                key={q.id}
                className="bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-7 shadow-paper space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-goji">
                  <span className="px-2 py-0.5 rounded bg-goji-tint">0{index + 1}</span>
                  <span>{pick(q.category)}</span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-pine">
                  {pick(q.question)}
                </h2>

                <div className="space-y-2.5">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.id)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-3 ${
                          selected
                            ? 'bg-pine-tint border-pine text-pine font-semibold shadow-sm'
                            : 'bg-rice/50 border-rice-border text-ink hover:border-bronze'
                        }`}
                      >
                        <span>{pick(opt.label)}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-pine shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}

            <div className="pt-2 text-center">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => {
                  setShowResult(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-goji hover:bg-goji-dark disabled:opacity-45 text-white text-base font-semibold shadow-paper transition-colors"
              >
                <Sparkles className="w-5 h-5" />
                <span>
                  {language === 'zh-HK' ? '查看我的體質分析結果' : 'Reveal My Constitution Result'}
                </span>
              </button>
            </div>
          </div>
        ) : (
          evaluation && (
            <div className="space-y-8">
              {/* Primary Result Card */}
              <div className="bg-white border border-rice-border rounded-3xl p-6 sm:p-10 shadow-elevated neo-corner-frame space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rice-border pb-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-goji">
                      {language === 'zh-HK' ? '你的主要體質傾向' : 'PRIMARY CONSTITUTION'}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-pine mt-1">
                      {pick(evaluation.primary.name)}
                    </h2>
                    <p className="text-sm font-medium text-bronze mt-1">
                      {pick(evaluation.primary.tagline)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rice-border text-xs font-medium text-ink-muted hover:text-pine"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{language === 'zh-HK' ? '重新測試' : 'Retake Quiz'}</span>
                  </button>
                </div>

                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {pick(evaluation.primary.description)}
                </p>

                {evaluation.secondary &&
                  evaluation.secondary.key !== evaluation.primary.key && (
                    <div className="rounded-xl bg-bronze-tint/70 border border-bronze/30 px-4 py-3 text-xs sm:text-sm text-pine">
                      <span className="font-semibold">
                        {language === 'zh-HK' ? '兼夾傾向：' : 'Secondary Tendency: '}
                      </span>
                      {pick(evaluation.secondary.name)} — {pick(evaluation.secondary.tagline)}
                    </div>
                  )}

                {/* Score Bars */}
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold text-ink-caption">
                    {language === 'zh-HK' ? '體質分數分佈' : 'Constitution Score Breakdown'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {evaluation.scores.slice(0, 6).map((item) => {
                      const prof = CONSTITUTION_PROFILES[item.key];
                      const pct = Math.min(100, Math.round((item.score / 14) * 100));
                      return (
                        <div key={item.key} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-pine">{pick(prof.name)}</span>
                            <span className="text-ink-caption">{item.score}</span>
                          </div>
                          <div className="h-2 rounded-full bg-rice-secondary overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.key === evaluation.primary.key ? 'bg-goji' : 'bg-pine/60'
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-rice/80 border border-rice-border rounded-2xl p-5 space-y-1.5">
                    <h3 className="font-serif text-base font-bold text-pine">
                      {language === 'zh-HK' ? '日常飲食宜忌' : 'Dietary Guidance'}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {pick(evaluation.primary.dietAdvice)}
                    </p>
                  </div>
                  <div className="bg-rice/80 border border-rice-border rounded-2xl p-5 space-y-1.5">
                    <h3 className="font-serif text-base font-bold text-pine">
                      {language === 'zh-HK' ? '起居作息配合' : 'Lifestyle & Care'}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {pick(evaluation.primary.lifestyleAdvice)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Matched Goji Shop Recommendation + Booking CTA */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendedProduct && (
                  <div className="bg-pine text-rice rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze">
                        <Coffee className="w-4 h-4" />
                        <span>
                          {language === 'zh-HK' ? '為你配對杞子商店茶飲' : 'MATCHED GOJI SHOP BLEND'}
                        </span>
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white">
                        {pick(recommendedProduct.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-rice/85">
                        {pick(recommendedProduct.subtitle)}
                      </p>
                      <p className="text-xs text-rice/70">
                        {pick(recommendedProduct.ingredients)}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between gap-3">
                      <span className="font-serif text-lg font-bold text-bronze">
                        HK${recommendedProduct.priceHkd}
                      </span>
                      <Link
                        to={`/shop?highlight=${recommendedProduct.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-pine text-xs sm:text-sm font-semibold hover:bg-rice transition-colors"
                      >
                        <span>{language === 'zh-HK' ? '前往杞子商店' : 'View in Shop'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="bg-rice-secondary border border-rice-border rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-pine">
                      {language === 'zh-HK'
                        ? '希望由註冊中醫師作詳細面診把脈？'
                        : 'Want an In-Person Registered CMP Evaluation?'}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {language === 'zh-HK'
                        ? '線上問卷僅屬初步參考，實際體質往往夾雜多項徵狀。歡迎將測試結果傳送至 WhatsApp，由醫師為你安排針對性調理。'
                        : 'Online questionnaires give an initial orientation. Send your summary via WhatsApp to consult our Registered CMPs.'}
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
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {language === 'zh-HK'
                        ? '帶測試結果 WhatsApp 預約'
                        : 'Send Quiz Result via WhatsApp'}
                    </span>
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
