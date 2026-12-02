import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  HeartHandshake,
  MoonStar,
  ShieldPlus,
  Sparkles,
  Sprout,
  Utensils,
} from 'lucide-react';
import { Specialty } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

const ICON_MAP = {
  Activity,
  Sparkles,
  HeartHandshake,
  Baby,
  Utensils,
  MoonStar,
  Sprout,
  ShieldPlus,
};

interface SpecialtyCardProps {
  specialty: Specialty;
  compact?: boolean;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ specialty, compact = false }) => {
  const { pick, t } = useLanguage();
  const Icon = ICON_MAP[specialty.iconName];

  return (
    <div className="group bg-white/85 border border-rice-border hover:border-bronze rounded-2xl p-6 shadow-paper hover:shadow-elevated transition-all duration-300 flex flex-col justify-between neo-corner-frame">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-pine-tint text-pine flex items-center justify-center group-hover:bg-pine group-hover:text-white transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          <Link
            to={`/services#${specialty.slug}`}
            className="text-xs font-medium text-ink-caption hover:text-goji transition-colors"
          >
            {t.common.learnMore} →
          </Link>
        </div>

        <h3 className="font-serif text-lg sm:text-xl font-bold text-pine mb-2">
          {pick(specialty.title)}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed mb-4">{pick(specialty.summary)}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {specialty.symptoms.slice(0, compact ? 4 : 7).map((symptom, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-full bg-rice-secondary text-ink-muted text-xs border border-rice-border/70"
            >
              {pick(symptom)}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-rice-border/70 flex items-center justify-between gap-2 text-xs">
        <Link
          to={`/cases?specialty=${specialty.id}`}
          className="inline-flex items-center gap-1 font-medium text-goji hover:text-goji-dark transition-colors"
        >
          <span>{t.common.relatedCases}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to={`/services#${specialty.slug}`}
          className="text-pine hover:underline underline-offset-4 font-medium"
        >
          {t.common.readMore}
        </Link>
      </div>
    </div>
  );
};
