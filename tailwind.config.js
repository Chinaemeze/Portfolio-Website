/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        midnight: "#08051F",
        surface: "#11102D",
        cyan: "#08E9D1",
        "soft-white": "#E8F4F2",
        muted: "#77798C",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        mono: ["Consolas", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
