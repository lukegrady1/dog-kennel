import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDF6E9",
        marigold: "#F4A93D",
        sunset: "#E76F3C",
        forest: "#2D4A3E",
        clay: "#B85C3C",
        sky: "#A8C9D9",
        bone: "#F5EFE0",
        charcoal: "#1F2A24",
        stone: "#6B7068",
        success: "#5B8C5A",
        error: "#C44536",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      fontSize: {
        "display-xl": ["72px", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-l": ["56px", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-m": ["40px", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "heading-l": ["28px", { lineHeight: "1.2" }],
        "heading-m": ["22px", { lineHeight: "1.3" }],
        "body-l": ["18px", { lineHeight: "1.6" }],
        "body-m": ["16px", { lineHeight: "1.6" }],
        "body-s": ["14px", { lineHeight: "1.5" }],
      },
      borderRadius: {
        card: "16px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.06)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-up-delay-1": "fade-up 0.7s ease-out 0.1s both",
        "fade-up-delay-2": "fade-up 0.7s ease-out 0.2s both",
        "fade-up-delay-3": "fade-up 0.7s ease-out 0.3s both",
        "slow-zoom": "slow-zoom 14s ease-out forwards",
        "spin-slow": "spin-slow 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
