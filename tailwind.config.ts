import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        gold: '#d4a574',
        'gold-light': '#e8c9a0',
        'gold-dark': '#b8894e',
      },
    },
  },
  plugins: [],
};

export default config;
