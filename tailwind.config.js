/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#F8FAFC",
        secondary: "#FFFFFF",
        electric: "#2563EB",
        pink: "#F472B6",
        navy: "#172554",
        muted: "#64748B",
        lightblue: "#DBEAFE",
        lightpink: "#FCE7F3",
        borderc: "#E2E8F0",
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