import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Combination A: 焦茶・柿澀本草 (Wabi-Sabi Palette)
        washi: '#F6F2EA',
        clay: '#ECE5D8',
        roast: '#2F2620',
        sumi: {
          DEFAULT: '#2B241E',
          stone: '#686057',
          caption: '#8E8579',
          light: '#EAE4DA',
        },
        persimmon: {
          DEFAULT: '#B56E3B',
          tint: '#F3E7DC',
        },
        reishi: {
          DEFAULT: '#7E3529',
          tint: '#F3E6E3',
        },
        timber: '#8A7560',
        hairline: 'rgba(138, 117, 96, 0.25)',

        // Semantic aliases mapped cleanly to Combination A (zero green)
        rice: {
          DEFAULT: '#F6F2EA',
          secondary: '#ECE5D8',
          border: 'rgba(138, 117, 96, 0.25)',
        },
        ink: {
          DEFAULT: '#2B241E',
          muted: '#686057',
          caption: '#8E8579',
        },
        amberwarm: {
          DEFAULT: '#B56E3B',
          tint: '#F3E7DC',
        },
        ochre: {
          DEFAULT: '#7E3529',
          dark: '#63281E',
          tint: '#F3E6E3',
        },
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', '"Noto Serif TC"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Noto Sans TC"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
