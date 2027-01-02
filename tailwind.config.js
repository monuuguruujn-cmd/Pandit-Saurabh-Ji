/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#42151D',
        wine: '#270C13',
        gold: '#C6A15B',
        champagne: '#E8D8B8',
        ivory: '#F8F3EA',
        charcoal: '#171416',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Serif Devanagari', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Noto Serif Devanagari', 'serif'],
      },
    },
  },
  plugins: [],
};
