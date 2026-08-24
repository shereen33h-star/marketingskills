import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        heebo: ["var(--font-heebo)", "sans-serif"],
      },
      colors: {
        riasec: {
          R: "#2563eb", // Realistic - blue
          I: "#7c3aed", // Investigative - purple
          A: "#db2777", // Artistic - pink
          S: "#16a34a", // Social - green
          E: "#ea580c", // Enterprising - orange
          C: "#0891b2", // Conventional - teal
        },
        brand: {
          ink: "#1a2b48",
          cream: "#fef9ef",
          paper: "#fffaf2",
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
