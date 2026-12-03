import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  /** 'slow' = 1300ms mountain-mist reveal (Home); 'fast' = 400ms immediate subtle fade */
  speed?: 'slow' | 'fast';
  /** Bypass animation completely for immediate first-paint inner page sections */
  instant?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  speed = 'slow',
  instant = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(instant || speed === 'fast');

  useEffect(() => {
    if (instant || speed === 'fast') {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [instant, speed]);

  if (instant) {
    return <div className={className}>{children}</div>;
  }

  if (speed === 'fast') {
    return (
      <div
        style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
        className={`animate-fade-fast ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
};
