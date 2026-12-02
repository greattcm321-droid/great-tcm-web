import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rice: {
          DEFAULT: '#F9F7F2',
          secondary: '#F2EFE7',
          border: '#E5DFD2',
        },
        pine: {
          DEFAULT: '#2C4C3B',
          dark: '#1F372B',
          tint: '#EBF1ED',
        },
        goji: {
          DEFAULT: '#A84432',
          dark: '#8C3626',
          tint: '#F9ECE9',
        },
        bronze: {
          DEFAULT: '#C28E5C',
          tint: '#F7F0E6',
        },
        ink: {
          DEFAULT: '#2D2D2D',
          muted: '#5E5B54',
          caption: '#8A857C',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', 'Georgia', 'serif'],
        sans: ['"Noto Sans TC"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 4px 20px -4px rgba(44, 76, 59, 0.06), 0 1px 4px rgba(45, 45, 45, 0.04)',
        elevated: '0 14px 36px -10px rgba(44, 76, 59, 0.12), 0 4px 12px rgba(45, 45, 45, 0.05)',
      },
      borderRadius: {
        arch: '9999px 9999px 1.25rem 1.25rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
