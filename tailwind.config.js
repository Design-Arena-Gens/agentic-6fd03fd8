/********** Tailwind CSS Config **********/
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#c41e3a',
          dark: '#94172b'
        }
      }
    },
  },
  plugins: [],
};
