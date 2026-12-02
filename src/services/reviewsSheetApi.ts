import { FeedbackSubmissionPayload, PatientReview } from '../types';

const GAS_WEBAPP_URL = (import.meta.env.VITE_GAS_WEBAPP_URL ?? '').trim();
const SESSION_CACHE_KEY = 'great_tcm_approved_reviews_v1';

export interface FetchReviewsResult {
  reviews: PatientReview[];
  isLiveConnected: boolean;
}

export interface SubmitFeedbackResult {
  ok: boolean;
  isSimulated: boolean;
  error?: string;
}

export interface GoogleJwtProfile {
  email: string;
  name: string;
  picture?: string;
  sub: string;
}

/**
 * Decodes a Google Identity Services JWT credential on the client for display.
 * Uses TextDecoder on base64url bytes so CJK names never suffer from mojibake.
 * True cryptographic/token verification happens server-side in Google Apps Script.
 */
export function decodeGoogleJwt(credential: string): GoogleJwtProfile | null {
  try {
    const parts = credential.split('.');
    if (parts.length < 2) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const binary = window.atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonText = new TextDecoder('utf-8').decode(bytes);
    const payload = JSON.parse(jsonText) as Record<string, unknown>;

    return {
      email: typeof payload.email === 'string' ? payload.email : '',
      name: typeof payload.name === 'string' ? payload.name : '',
      picture: typeof payload.picture === 'string' ? payload.picture : undefined,
      sub: typeof payload.sub === 'string' ? payload.sub : '',
    };
  } catch {
    return null;
  }
}

export function isGasConfigured(): boolean {
  return GAS_WEBAPP_URL.length > 0;
}

function normalizeRemoteReviews(rawList: unknown[]): PatientReview[] {
  return rawList
    .map((item, idx): PatientReview | null => {
      if (!item || typeof item !== 'object') return null;
      const r = item as Record<string, unknown>;
      const content = typeof r.content === 'string' ? r.content.trim() : '';
      if (!content) return null;

      const ratingNum = Number(r.rating);
      const rating = Number.isFinite(ratingNum)
        ? Math.min(5, Math.max(1, Math.round(ratingNum)))
        : 5;

      return {
        id: typeof r.id === 'string' && r.id ? r.id : `gas-review-${idx}`,
        publicAlias:
          typeof r.publicAlias === 'string' && r.publicAlias.trim()
            ? r.publicAlias.trim()
            : '匿名患者',
        rating,
        doctorName: typeof r.doctor === 'string' ? r.doctor : '杞子中醫團隊',
        specialtyName: typeof r.specialty === 'string' ? r.specialty : '中醫調理',
        content,
        timestamp: typeof r.timestamp === 'string' ? r.timestamp : '',
        verifiedSource: 'google-sheet',
      };
    })
    .filter((r): r is PatientReview => r !== null);
}

export async function fetchApprovedReviews(): Promise<FetchReviewsResult> {
  if (!GAS_WEBAPP_URL) {
    return { reviews: [], isLiveConnected: false };
  }

  try {
    const cached = window.sessionStorage.getItem(SESSION_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as PatientReview[];
      if (Array.isArray(parsed)) {
        return { reviews: parsed, isLiveConnected: true };
      }
    }
  } catch {
    // Ignore cache parse issues
  }

  try {
    const response = await fetch(GAS_WEBAPP_URL, {
      method: 'GET',
      redirect: 'follow',
    });

    if (!response.ok) {
      return { reviews: [], isLiveConnected: false };
    }

    const data = (await response.json()) as { reviews?: unknown[] } | unknown[];
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data?.reviews)
        ? data.reviews
        : [];
    const normalized = normalizeRemoteReviews(list);

    try {
      window.sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage quota issues
    }

    return { reviews: normalized, isLiveConnected: true };
  } catch {
    return { reviews: [], isLiveConnected: false };
  }
}

export async function submitPatientFeedback(
  payload: FeedbackSubmissionPayload
): Promise<SubmitFeedbackResult> {
  if (!GAS_WEBAPP_URL) {
    // Local preview mode when Apps Script endpoint is not configured yet
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    return { ok: true, isSimulated: true };
  }

  try {
    const response = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: {
        // text/plain avoids CORS preflight OPTIONS request unsupported by Google Apps Script
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });

    if (!response.ok) {
      return {
        ok: false,
        isSimulated: false,
        error: `HTTP ${response.status}`,
      };
    }

    const result = (await response.json()) as { ok?: boolean; error?: string };
    if (result && result.ok === false) {
      return {
        ok: false,
        isSimulated: false,
        error: result.error ?? 'Submission rejected',
      };
    }

    try {
      window.sessionStorage.removeItem(SESSION_CACHE_KEY);
    } catch {
      // Ignore cache clear failure
    }

    return { ok: true, isSimulated: false };
  } catch (err) {
    return {
      ok: false,
      isSimulated: false,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}
