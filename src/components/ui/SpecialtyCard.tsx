import React from 'react';
import { Link } from 'react-router-dom';
import { Specialty } from '../../types';
import { formatSpecialtyNumeral } from '../../data/specialties';
import { useLanguage } from '../../context/LanguageContext';

interface SpecialtyCardProps {
  specialty: Specialty;
  index: number;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ specialty, index }) => {
  const { language, pick } = useLanguage();
  const numLabel = formatSpecialtyNumeral(index, language);

  return (
    <Link
      to={`/services?tab=${specialty.slug}`}
      className="group block py-6 sm:py-8 px-1 sm:px-4 border-t border-hairline hover:bg-washi/65 transition-colors"
    >
      <span className="block font-serif text-xs sm:text-sm font-medium tracking-[0.2em] text-persimmon mb-2.5">
        {numLabel}
      </span>
      <h3 className="font-serif text-base sm:text-lg font-medium text-sumi group-hover:text-persimmon transition-colors leading-snug mb-2">
        {pick(specialty.title)}
      </h3>
      <p className="text-xs sm:text-sm text-sumi-stone leading-[1.8] line-clamp-2">
        {pick(specialty.summary)}
      </p>
    </Link>
  );
};
