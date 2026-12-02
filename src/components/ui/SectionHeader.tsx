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
    <div className={`max-w-2xl mb-10 ${alignClasses}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-goji mb-2.5 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="w-5 h-px bg-bronze" />
          <span>{eyebrow}</span>
          <span className="w-5 h-px bg-bronze" />
        </div>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-pine leading-snug">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};
