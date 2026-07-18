/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary:       'var(--primary)',
        'primary-dark':'var(--primary-dark)',
      },
      fontFamily: { sans: ['Poppins','sans-serif'] },
      borderRadius: { '2xl':'1rem', '3xl':'1.5rem' },
    },
  },
  plugins: [],
};
