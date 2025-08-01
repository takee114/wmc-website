/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Spectral', 'serif'],
        spectral: ["Spectral", "serif"],
      },
      colors: {
        tertiary: '#B98e2E',
      },
    },
    plugins: [],
  },
};
