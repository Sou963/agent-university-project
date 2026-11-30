/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Noto Sans Bengali covers Bangla, and falls back to system fonts for English.
        sans: ['"Noto Sans Bengali"', '"Noto Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};