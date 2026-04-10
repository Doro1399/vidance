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
        cream: {
          50: "#FDFCFA",
          100: "#FAF7F3",
          200: "#F3EDE6",
          300: "#E8DFD4",
        },
        ink: {
          DEFAULT: "#1C1917",
          muted: "#57534E",
          subtle: "#78716C",
        },
        sand: {
          DEFAULT: "#C9B8A6",
          light: "#D9CEC2",
        },
        rose: {
          DEFAULT: "#C4A5A8",
          deep: "#9E7B80",
        },
        plum: {
          DEFAULT: "#5C4A58",
          deep: "#3D3239",
        },
        gold: {
          DEFAULT: "#B5A06E",
          muted: "#C4B896",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28, 25, 23, 0.04), 0 8px 24px rgba(28, 25, 23, 0.06)",
        card: "0 1px 0 rgba(28, 25, 23, 0.04), 0 12px 40px rgba(28, 25, 23, 0.07)",
        "card-hover":
          "0 1px 0 rgba(28, 25, 23, 0.06), 0 20px 48px rgba(28, 25, 23, 0.1)",
      },
      transitionDuration: {
        DEFAULT: "220ms",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s var(--ease-out) forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
