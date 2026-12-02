import React from 'react';
import { Link } from 'react-router-dom';
import { Specialty } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface SpecialtyCardProps {
  specialty: Specialty;
  index: number;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ specialty, index }) => {
  const { pick } = useLanguage();
  const numLabel = String(index + 1).padStart(2, '0');

  return (
    <Link
      to={`/services?tab=${specialty.slug}`}
      className="group block py-6 sm:py-8 px-1 sm:px-4 border-t border-rice-border hover:bg-rice-secondary/50 transition-colors"
    >
      <span className="block text-xs font-medium tracking-[0.2em] text-amberwarm mb-2.5">
        {numLabel}
      </span>
      <h3 className="font-serif text-base sm:text-lg font-medium text-ink group-hover:text-amberwarm transition-colors leading-snug mb-2">
        {pick(specialty.title)}
      </h3>
      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">
        {pick(specialty.summary)}
      </p>
    </Link>
  );
};
