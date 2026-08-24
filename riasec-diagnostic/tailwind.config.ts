import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        riasec: {
          R: "#2E7D32",
          I: "#1565C0",
          A: "#7B1FA2",
          S: "#EF6C00",
          E: "#C62828",
          C: "#00838F",
        },
        brand: {
          50: "#f4f7ff",
          100: "#e7edff",
          500: "#4f5fd6",
          600: "#3f4bc4",
          700: "#333da3",
        },
      },
      fontFamily: {
        sans: ["Assistant", "Rubik", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
