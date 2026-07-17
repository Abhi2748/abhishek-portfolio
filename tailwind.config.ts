import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        os: {
          bg: "#0a0c10",
          panel: "#10131a",
          terminal: "#0d0f14",
          border: "#1c212b",
          borderHover: "#2a3140",
          text: "#e8eaee",
          muted: "#8a93a3",
          dim: "#58606f",
          faint: "#3a4252",
          accent: "#4d9fff",
          error: "#c96a6a",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      maxWidth: {
        content: "1120px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        blink: "blink 0.8s step-end infinite",
        ticker: "ticker 32s linear infinite",
        "pulse-dot": "pulseDot 2s infinite",
      },
      backgroundImage: {
        grid: `linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)`,
      },
      backgroundSize: {
        grid: "56px 56px",
      },
    },
  },
  plugins: [],
};
export default config;
