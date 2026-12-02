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
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-amberwarm mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-ink leading-snug tracking-wide">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-ink-muted leading-[1.8]">
          {subtitle}
        </p>
      )}
    </div>
  );
};
