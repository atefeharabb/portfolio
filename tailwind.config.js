/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#FFFFFF",
        secondary: "#F8FAFC",
        electric: "#2563EB",
        pink: "#EC4899",
        muted: "#64748B",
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