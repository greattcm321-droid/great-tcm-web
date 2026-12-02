import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rice: {
          DEFAULT: '#FAF8F5',
          secondary: '#F2EFE9',
          border: '#E5E0D8',
        },
        ink: {
          DEFAULT: '#1C1B19',
          muted: '#5C5852',
          caption: '#8A847C',
        },
        amberwarm: {
          DEFAULT: '#C67D3B',
          tint: '#F5ECE3',
        },
        ochre: {
          DEFAULT: '#8C3B2B',
          dark: '#722E21',
          tint: '#F6EBE8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif TC"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Noto Sans TC"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
