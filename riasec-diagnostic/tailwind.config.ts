import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-heebo)", "Heebo", "Arial", "sans-serif"],
      },
      colors: {
        r: { DEFAULT: "#e8734a", soft: "#fdece3" }, // Realistic
        i: { DEFAULT: "#3b82c4", soft: "#e6f1fb" }, // Investigative
        a: { DEFAULT: "#a855c8", soft: "#f5eafb" }, // Artistic
        s: { DEFAULT: "#3fa06e", soft: "#e6f7ee" }, // Social
        e: { DEFAULT: "#e0a72c", soft: "#fdf3dc" }, // Enterprising
        c: { DEFAULT: "#4b6a8a", soft: "#e9eef4" }, // Conventional
        brand: {
          bg: "#fbf7f0",
          ink: "#26313f",
        },
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
