import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        noir: "#050505",
        ink: "#0b0a08",
        champagne: "#d7b56d",
        porcelain: "#f6eee1",
        oxblood: "#4c121a",
        moss: "#243327",
        smoke: "#9b9284"
      },
      fontFamily: {
        display: ["var(--font-display)", "Didot", "serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(215, 181, 109, 0.22)",
        velvet: "0 28px 90px rgba(0, 0, 0, 0.55)"
      }
    }
  },
  plugins: []
};

export default config;
