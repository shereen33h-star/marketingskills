import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        riasec: {
          R: "#C1543C",
          I: "#3C7DC1",
          A: "#A24FC1",
          S: "#D9A62E",
          E: "#4FAF63",
          C: "#6B7A8F",
        },
        bg: "#0F1B2D",
        panel: "#16263D",
        panel2: "#1D3049",
        ink: "#ECE6D8",
        "ink-dim": "#9FB0C4",
        gold: "#D4AF37",
        "gold-dim": "#8C7A3A",
        border: "#253A58",
        "border-light": "#2C4160",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
