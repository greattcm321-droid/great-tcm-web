import React from 'react';

interface GojiSealLogoProps {
  className?: string;
}

export const GojiSealLogo: React.FC<GojiSealLogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer seal frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="#F9F7F2"
        stroke="#2C4C3B"
        strokeWidth="2.2"
      />
      <rect
        x="8"
        y="8"
        width="48"
        height="48"
        rx="10"
        stroke="#C28E5C"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {/* Botanical calyx leaves */}
      <path
        d="M32 16C34.5 11.5 39 10.5 42.5 12C40 16.5 36 18 32 17C28 18 24 16.5 21.5 12C25 10.5 29.5 11.5 32 16Z"
        fill="#2C4C3B"
      />
      {/* Stylized goji berry */}
      <path
        d="M32 17.5C24.5 22.5 21.5 31 23 39.5C24.5 45.5 28.2 48.5 32 48.5C35.8 48.5 39.5 45.5 41 39.5C42.5 31 39.5 22.5 32 17.5Z"
        fill="#A84432"
      />
      {/* Delicate highlight */}
      <path
        d="M27.5 30C28.2 26 29.8 23.2 31.2 21.5"
        stroke="#F9F7F2"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Subtle traditional seal stamp mark */}
      <rect x="43" y="42" width="11" height="11" rx="2" fill="#A84432" fillOpacity="0.92" />
      <text
        x="48.5"
        y="49.8"
        textAnchor="middle"
        fill="#F9F7F2"
        fontSize="7"
        fontWeight="700"
        fontFamily="serif"
      >
        杞
      </text>
    </svg>
  );
};
