import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#102033",
        cloud: "#f4f7fb",
        sky: "#b8e2ff",
        mint: "#bce9d2",
        gold: "#f6d58e",
        coral: "#f6b7a7"
      },
      fontFamily: {
        sans: ["Avenir Next", "Segoe UI", "Helvetica Neue", "sans-serif"],
        display: ["Iowan Old Style", "Georgia", "serif"]
      },
      boxShadow: {
        panel: "0 24px 60px rgba(16, 32, 51, 0.12)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(16, 32, 51, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 32, 51, 0.05) 1px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        appear: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        appear: "appear 0.7s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
