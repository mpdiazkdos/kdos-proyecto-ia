/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: "#2857a6" },
      fontFamily: { sans: ["Aptos", "ui-sans-serif", "system-ui"] },
      fontSize: { base: "12px" },
      borderRadius: { "2xl": "1rem" },
    },
  },
  plugins: [],
};
