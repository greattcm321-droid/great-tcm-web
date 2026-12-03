export type Language = 'zh-HK' | 'en-US';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type DoctorId = 'lau' | 'wong';

export interface Doctor {
  id: DoctorId;
  name: LocalizedText;
  title: LocalizedText;
  registration: LocalizedText;
  regNumber?: string;
  education: LocalizedText[];
  specialties: LocalizedText[];
  specialtyIds: string[];
  philosophy: LocalizedText;
  bio: LocalizedText;
  accentColor: 'ink' | 'ochre';
}

export interface Specialty {
  id: string;
  slug: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  symptoms: LocalizedText[];
  modalities: LocalizedText[];
  doctorIds: DoctorId[];
  iconName:
    | 'Activity'
    | 'Sparkles'
    | 'HeartHandshake'
    | 'Baby'
    | 'Utensils'
    | 'MoonStar'
    | 'Sprout'
    | 'ShieldPlus'
    | 'Gauge'
    | 'HeartPulse';
}

export type KnowledgeEntryType = 'case' | 'article';

export interface ArticleSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface KnowledgeEntry {
  id: string;
  slug: string;
  type: KnowledgeEntryType;
  categorySlug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  keywords: string[];
  coverImage?: string;
  publishedAt: string;
  doctorId: DoctorId;
  durationTag?: LocalizedText;
  readingTime?: LocalizedText;
  content: {
    // Structured 4-part clinical case fields (used when type === 'case')
    patientProfile?: LocalizedText;
    tcmDiagnosis?: LocalizedText;
    treatmentPlan?: LocalizedText;
    outcomeAndNote?: LocalizedText;
    // Long-form editorial article sections (used when type === 'article')
    intro?: LocalizedText;
    sections?: ArticleSection[];
    keyTakeaway?: LocalizedText;
    closingNote?: LocalizedText;
  };
}

/** Backwards-compatible alias */
export type ClinicalCase = KnowledgeEntry;

export interface PatientReview {
  id: string;
  publicAlias: string;
  rating: number;
  doctorId?: DoctorId | 'clinic';
  doctorName: string;
  specialtyId?: string;
  specialtyName: string;
  content: string;
  timestamp: string;
  verifiedSource?: 'seed' | 'google-sheet';
}

export interface FeedbackSubmissionPayload {
  idToken: string;
  publicAlias: string;
  rating: number;
  doctorId: string;
  doctorName: string;
  specialtyId: string;
  specialtyName: string;
  content: string;
  language: Language;
  isDemoAuth?: boolean;
}

export type ConstitutionKey =
  | 'balanced'
  | 'qiDeficiency'
  | 'yangDeficiency'
  | 'yinDeficiency'
  | 'phlegmDampness'
  | 'dampHeat'
  | 'qiStagnation';

export interface QuizOption {
  id: string;
  label: LocalizedText;
  weights: Partial<Record<ConstitutionKey, number>>;
}

export interface QuizQuestion {
  id: string;
  category: LocalizedText;
  question: LocalizedText;
  options: QuizOption[];
}

export interface ConstitutionProfile {
  key: ConstitutionKey;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  dietAdvice: LocalizedText;
  lifestyleAdvice: LocalizedText;
  recommendedProductId: string;
  recommendedSpecialtyId: string;
}

export interface ShopProduct {
  id: string;
  category: 'tea' | 'wellness';
  constitutionKey?: ConstitutionKey;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceHkd: number;
  unitLabel: LocalizedText;
  ingredients: LocalizedText;
  brewingOrUsage: LocalizedText;
  suitableFor: LocalizedText;
  badge?: LocalizedText;
}
