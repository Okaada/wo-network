import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        wall: "var(--wall)",
        tag: "var(--tag)",
        "tag-deep": "var(--tag-deep)",
        etch: "var(--etch)",
        "etch-soft": "var(--etch-soft)",
        rule: "var(--rule)",
        "on-wall": "var(--on-wall)",
        "on-wall-soft": "var(--on-wall-soft)",
        signal: "#ffc929",
        "signal-deep": "#e6b000",
        graphite: "#15181b",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "sans-serif"],
        display: ["var(--font-barlow-condensed)", "sans-serif"],
        logo: ["var(--font-logo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
