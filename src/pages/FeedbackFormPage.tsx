import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  Lock,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { DOCTORS } from '../data/doctors';
import { SPECIALTIES } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import {
  decodeGoogleJwt,
  isGasConfigured,
  submitPatientFeedback,
} from '../services/reviewsSheetApi';

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              width?: number;
              text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
              locale?: string;
            }
          ) => void;
          disableAutoSelect?: () => void;
        };
      };
    };
  }
}

interface AuthUser {
  idToken: string;
  email: string;
  name: string;
  picture?: string;
  isDemo: boolean;
}

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();

function fallbackExecCommandCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

function copySynchronouslyInGesture(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackExecCommandCopy(text));
  }
  return Promise.resolve(fallbackExecCommandCopy(text));
}

export const FeedbackFormPage: React.FC = () => {
  const { language, t, pick } = useLanguage();
  const [searchParams] = useSearchParams();

  // Strictly unlisted & noindex
  useSEO({
    title:
      language === 'zh-HK'
        ? '診症回饋｜杞子中醫診所 Great TCM'
        : 'Patient Feedback｜Great TCM Clinic',
    description: 'Private patient feedback form for Great TCM Clinic.',
    noindex: true,
  });

  // Resolve initial pre-selections from URL query params (?doctor=lau|wong, &specialty=...)
  const initialDoctorId = useMemo(() => {
    const param = (searchParams.get('doctor') ?? '').trim().toLowerCase();
    if (param === 'lau' || param.includes('lau') || param.includes('劉')) return 'lau';
    if (param === 'wong' || param.includes('wong') || param.includes('黃')) return 'wong';
    return 'lau';
  }, [searchParams]);

  const initialSpecialtyId = useMemo(() => {
    const param = (searchParams.get('specialty') ?? '').trim().toLowerCase();
    if (!param) return SPECIALTIES[0].id;
    const found = SPECIALTIES.find(
      (s) =>
        s.id.toLowerCase() === param ||
        s.slug.toLowerCase() === param ||
        s.title.zh.toLowerCase().includes(param) ||
        s.title.en.toLowerCase().includes(param)
    );
    return found ? found.id : SPECIALTIES[0].id;
  }, [searchParams]);

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const gsiContainerRef = useRef<HTMLDivElement | null>(null);

  const [rating, setRating] = useState<number>(5);
  const [doctorId, setDoctorId] = useState<string>(initialDoctorId);
  const [specialtyId, setSpecialtyId] = useState<string>(initialSpecialtyId);
  const [publicAlias, setPublicAlias] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const [formError, setFormError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedState, setSubmittedState] = useState<{
    text: string;
    copiedOnSubmit: boolean;
    isSimulated: boolean;
  } | null>(null);
  const [manualCopied, setManualCopied] = useState<boolean>(false);

  const handleGoogleCredential = useCallback((response: { credential: string }) => {
    const decoded = decodeGoogleJwt(response.credential);
    if (!decoded) return;
    setAuthUser({
      idToken: response.credential,
      email: decoded.email,
      name: decoded.name || decoded.email,
      picture: decoded.picture,
      isDemo: false,
    });
    setPublicAlias((prev) => {
      if (prev.trim()) return prev;
      // Suggest a privacy-friendly short initial instead of full email
      const firstToken = decoded.name?.trim().split(/\s+/)[0] ?? '';
      return firstToken;
    });
  }, []);

  // Load Google Identity Services SDK ONLY when VITE_GOOGLE_CLIENT_ID is set
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || authUser) return;

    let cancelled = false;
    const initGsi = () => {
      if (cancelled || !gsiContainerRef.current || !window.google?.accounts?.id) return;
      gsiContainerRef.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredential,
      });
      window.google.accounts.id.renderButton(gsiContainerRef.current, {
        theme: 'outline',
        size: 'large',
        width: 300,
        text: 'signin_with',
        locale: language === 'zh-HK' ? 'zh-HK' : 'en',
      });
    };

    if (window.google?.accounts?.id) {
      initGsi();
      return () => {
        cancelled = true;
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existingScript) {
      existingScript.addEventListener('load', initGsi);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', initGsi);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', initGsi);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', initGsi);
    };
  }, [authUser, handleGoogleCredential, language]);

  const handleDemoSignIn = () => {
    setAuthUser({
      idToken: 'DEMO_LOCAL_PREVIEW_TOKEN',
      email: 'demo-patient@example.com',
      name: language === 'zh-HK' ? '模擬測試訪客' : 'Demo Visitor',
      isDemo: true,
    });
  };

  const handleSignOut = () => {
    window.google?.accounts?.id?.disableAutoSelect?.();
    setAuthUser(null);
  };

  const resolveDoctorDisplayName = (id: string): string => {
    if (id === 'clinic') return t.feedback.clinicOverall;
    const found = DOCTORS.find((d) => d.id === id);
    return found ? pick(found.name) : id;
  };

  const resolveSpecialtyDisplayName = (id: string): string => {
    if (id === 'general') return t.feedback.generalConsultation;
    const found = SPECIALTIES.find((s) => s.id === id);
    return found ? pick(found.title) : id;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!authUser) return;

    const trimmedAlias = publicAlias.trim();
    const trimmedContent = content.trim();

    if (!trimmedAlias || trimmedContent.length < 6) {
      setFormError(t.feedback.errorRequired);
      return;
    }

    setFormError('');

    // CRITICAL FOR iOS SAFARI / WHATSAPP IN-APP BROWSER:
    // Start clipboard write synchronously inside the submit handler BEFORE any `await`!
    const copyPromise = copySynchronouslyInGesture(trimmedContent);

    setIsSubmitting(true);

    const [submitResult, copiedOk] = await Promise.all([
      submitPatientFeedback({
        idToken: authUser.idToken,
        publicAlias: trimmedAlias,
        rating,
        doctorId,
        doctorName: resolveDoctorDisplayName(doctorId),
        specialtyId,
        specialtyName: resolveSpecialtyDisplayName(specialtyId),
        content: trimmedContent,
        language,
        isDemoAuth: authUser.isDemo,
      }),
      copyPromise,
    ]);

    setIsSubmitting(false);

    if (!submitResult.ok) {
      setFormError(`${t.feedback.errorSubmitFailed} (${submitResult.error ?? ''})`);
      return;
    }

    setSubmittedState({
      text: trimmedContent,
      copiedOnSubmit: copiedOk,
      isSimulated: submitResult.isSimulated,
    });
  };

  const handleCopyAgain = () => {
    if (!submittedState) return;
    copySynchronouslyInGesture(submittedState.text).then((ok) => {
      if (ok) {
        setManualCopied(true);
        window.setTimeout(() => setManualCopied(false), 3000);
      }
    });
  };

  // Success Bridge Screen
  if (submittedState) {
    return (
      <div className="py-12 sm:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-rice-border rounded-3xl p-6 sm:p-10 shadow-elevated neo-corner-frame space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-pine-tint text-pine flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-pine">
                {t.feedback.successTitle}
              </h1>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {t.feedback.successSubtitle}
              </p>
            </div>

            {/* Auto-copy status banner */}
            <div
              className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2 ${
                submittedState.copiedOnSubmit || manualCopied
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>
                {submittedState.copiedOnSubmit || manualCopied
                  ? t.feedback.copiedBanner
                  : t.feedback.copyFailedBanner}
              </span>
            </div>

            {/* Read-only submitted text box + backup copy button */}
            <div className="space-y-2.5">
              <textarea
                readOnly
                value={submittedState.text}
                rows={4}
                aria-label="Submitted feedback text"
                onClick={(e) => e.currentTarget.select()}
                className="w-full rounded-xl bg-rice border border-rice-border p-4 text-sm text-ink leading-relaxed focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopyAgain}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-pine text-pine hover:bg-pine-tint text-sm font-medium transition-colors"
              >
                <ClipboardCopy className="w-4 h-4" />
                <span>{manualCopied ? t.feedback.copiedDoneBtn : t.feedback.copyAgainBtn}</span>
              </button>
            </div>

            {/* Primary High-Conversion Google Maps CTA */}
            <div className="pt-2 space-y-3">
              <a
                href={CLINIC_INFO.googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-goji hover:bg-goji-dark text-white text-base font-semibold shadow-elevated transition-all hover:-translate-y-0.5 text-center"
              >
                <span>{t.feedback.googleMapsCta}</span>
                <ExternalLink className="w-5 h-5 shrink-0" />
              </a>
              <p className="text-xs text-center text-ink-muted leading-relaxed">
                {t.feedback.googleMapsStepGuide}
              </p>
              {submittedState.isSimulated && (
                <p className="text-[11px] text-center text-ink-caption">
                  {t.feedback.demoSubmitNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bronze-tint text-pine text-xs font-semibold border border-bronze/30">
            <Lock className="w-3.5 h-3.5 text-goji" />
            <span>{CLINIC_INFO.brandZh} · Great TCM</span>
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-pine">
            {t.feedback.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {t.feedback.pageSubtitle}
          </p>
        </div>

        {/* Step 1: Google Sign-In Verification Gate */}
        <section className="bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-7 shadow-paper space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-pine-tint text-pine flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-pine">{t.feedback.stepAuthTitle}</h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                {t.feedback.stepAuthDesc}
              </p>
            </div>
          </div>

          {authUser ? (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-pine-tint/70 border border-pine/20 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
                {authUser.picture ? (
                  <img
                    src={authUser.picture}
                    alt={authUser.name}
                    className="w-9 h-9 rounded-full border border-white"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-pine text-white flex items-center justify-center text-sm font-bold">
                    {authUser.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-pine">
                    {t.feedback.signedInAs}: {authUser.name}
                  </p>
                  <p className="text-ink-muted">{authUser.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-xs font-medium text-goji hover:underline"
              >
                {t.feedback.switchAccount}
              </button>
            </div>
          ) : GOOGLE_CLIENT_ID ? (
            <div className="pt-1 flex justify-center">
              <div ref={gsiContainerRef} className="min-h-[44px]" />
            </div>
          ) : (
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleDemoSignIn}
                className="w-full px-4 py-3 rounded-xl border-2 border-dashed border-bronze bg-bronze-tint/70 hover:bg-bronze-tint text-pine text-sm font-semibold transition-colors"
              >
                {t.feedback.demoAuthBtn}
              </button>
              <p className="text-xs text-ink-caption text-center">{t.feedback.demoNotice}</p>
            </div>
          )}
        </section>

        {/* Step 2: Feedback Form */}
        <form
          onSubmit={handleSubmit}
          className={`bg-white/95 border border-rice-border rounded-3xl p-6 sm:p-8 shadow-paper space-y-6 transition-opacity ${
            authUser ? 'opacity-100' : 'opacity-60 pointer-events-none select-none'
          }`}
          aria-disabled={!authUser}
        >
          {/* Star Rating */}
          <div>
            <label className="block text-sm font-semibold text-pine mb-2">
              {t.feedback.ratingLabel}
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`${star} stars`}
                  className="p-1.5 rounded-lg hover:bg-rice-secondary transition-colors"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-rice-border fill-transparent'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm font-semibold text-goji">{rating} / 5</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Attending Doctor */}
            <div>
              <label htmlFor="feedback-doctor" className="block text-sm font-semibold text-pine mb-1.5">
                {t.feedback.doctorLabel}
              </label>
              <select
                id="feedback-doctor"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full rounded-xl border border-rice-border bg-rice/60 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:outline-none"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {pick(doc.name)}
                  </option>
                ))}
                <option value="clinic">{t.feedback.clinicOverall}</option>
              </select>
            </div>

            {/* Specialty */}
            <div>
              <label
                htmlFor="feedback-specialty"
                className="block text-sm font-semibold text-pine mb-1.5"
              >
                {t.feedback.specialtyLabel}
              </label>
              <select
                id="feedback-specialty"
                value={specialtyId}
                onChange={(e) => setSpecialtyId(e.target.value)}
                className="w-full rounded-xl border border-rice-border bg-rice/60 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:outline-none"
              >
                {SPECIALTIES.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {pick(sp.title)}
                  </option>
                ))}
                <option value="general">{t.feedback.generalConsultation}</option>
              </select>
            </div>
          </div>

          {/* Public Alias */}
          <div>
            <label htmlFor="feedback-alias" className="block text-sm font-semibold text-pine mb-1.5">
              {t.feedback.aliasLabel}
            </label>
            <input
              id="feedback-alias"
              type="text"
              required
              value={publicAlias}
              onChange={(e) => setPublicAlias(e.target.value)}
              placeholder={t.feedback.aliasPlaceholder}
              className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-2.5 text-sm text-ink focus:border-pine focus:outline-none"
            />
          </div>

          {/* Feedback Textarea */}
          <div>
            <label
              htmlFor="feedback-content"
              className="block text-sm font-semibold text-pine mb-1.5"
            >
              {t.feedback.contentLabel}
            </label>
            <textarea
              id="feedback-content"
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t.feedback.contentPlaceholder}
              className="w-full rounded-xl border border-rice-border bg-rice/60 px-4 py-3 text-sm text-ink leading-relaxed focus:border-pine focus:outline-none"
            />
            <p className="mt-1.5 text-xs text-ink-caption">{t.feedback.contentHelper}</p>
          </div>

          {formError && (
            <div className="rounded-xl bg-goji-tint border border-goji/30 px-4 py-3 text-xs sm:text-sm text-goji font-medium">
              {formError}
            </div>
          )}

          <button
            type="submit"
            disabled={!authUser || isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-goji hover:bg-goji-dark disabled:opacity-50 text-white text-base font-semibold shadow-paper transition-colors"
          >
            <ClipboardCopy className="w-5 h-5" />
            <span>{isSubmitting ? t.feedback.submittingBtn : t.feedback.submitBtn}</span>
          </button>

          {!isGasConfigured() && (
            <p className="text-[11px] text-center text-ink-caption">
              {language === 'zh-HK'
                ? '目前未設定 VITE_GAS_WEBAPP_URL，送出將執行本地模擬並測試自動複製＋Google Maps 引導流程。'
                : 'VITE_GAS_WEBAPP_URL is unset: submission simulates locally while running real auto-copy & Google Maps redirect.'}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};
