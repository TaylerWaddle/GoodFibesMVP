import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f0faf4",
          100: "#dcf4e6",
          200: "#bbe9ce",
          300: "#86d4aa",
          400: "#4db87f",
          500: "#2a9d5c",
          600: "#1e7d47",
          700: "#1a6339",
          800: "#184f30",
          900: "#154129",
          950: "#0a2418",
        },
        gold: {
          50:  "#fdfbe8",
          100: "#faf6c5",
          200: "#f5ea8d",
          300: "#edd84d",
          400: "#e3c320",
          500: "#c9a813",
          600: "#a8840e",
          700: "#86610f",
          800: "#6f4d13",
          900: "#5e4016",
          950: "#362108",
        },
        earth: {
          50:  "#faf7f2",
          100: "#f3ede1",
          200: "#e5d8c2",
          300: "#d3bc98",
          400: "#bc9a6c",
          500: "#ac8250",
          600: "#9d7044",
          700: "#835a3a",
          800: "#6b4a33",
          900: "#573d2d",
          950: "#2e1f16",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
