/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F8F6',
        ink: '#1C2B22',
        muted: '#5F6F65',
        line: '#DCE3DE',
        leaf: { DEFAULT: '#2F6B45', dark: '#245537', soft: '#E8F1EB' },
        soon: '#B7791F',
        expired: '#B83A32',
      },
      fontFamily: { sans: ['Figtree', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
