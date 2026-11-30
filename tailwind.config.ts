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
          DEFAULT: "#070B10",
          surface: "#0F172A",
          border: "rgba(255, 255, 255, 0.08)",
        },
        iceWhite: {
          DEFAULT: "#F1F5F9",
          light: "#FFFFFF",
          muted: "#94A3B8",
        },
        auroraGreen: {
          DEFAULT: "#10B981",
          hover: "#34D399",
          glow: "#6EE7B7",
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
