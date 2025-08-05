/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Spectral'],
        spectral: ["Spectral"],
      },
      colors: {
        tertiary: '#B98e2E',
      },
    },
    plugins: [],
  },
};
