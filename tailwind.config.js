/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#08090D",
        secondary: "#10131C",
        electric: "#2563EB",
        pink: "#F472B6",
        muted: "#A1A1AA",
      },
      fontFamily: {
        vazir: ["Vazirmatn", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(37,99,235,0.4)",
      },
    },
  },
  plugins: [],
};