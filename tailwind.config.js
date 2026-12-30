/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#17503F', light: '#1F6650' },
        sand: { DEFAULT: '#F3C9A0', light: '#F6D9BC', dark: '#9A5B34' },
      },
    },
  },
  plugins: [],
};
