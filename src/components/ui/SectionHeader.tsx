import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 sm:mb-16 ${alignClasses}`}>
      {eyebrow && (
        <div className={`mb-3 ${align === 'center' ? 'flex justify-center' : ''}`}>
          <p className="section-label">{eyebrow}</p>
        </div>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-sumi leading-snug tracking-[0.14em]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-sumi-stone leading-[1.9] tracking-[0.04em]">
          {subtitle}
        </p>
      )}
    </div>
  );
};
