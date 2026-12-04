import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "var(--accent)",
        nightBlack: {
          DEFAULT: "#F8FAFC",
          surface: "#FFFFFF",
          border: "#E2E8F0",
        },
        iceWhite: {
          DEFAULT: "#0F172A",
          light: "#0F172A",
          muted: "#475569",
        },
        auroraGreen: {
          DEFAULT: "#0369A1",
          hover: "#0284C7",
          glow: "#047857",
        },
      },
      fontFamily: {
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
