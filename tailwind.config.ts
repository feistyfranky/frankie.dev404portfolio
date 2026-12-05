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
          DEFAULT: "#07090F",
          surface: "#0D121C",
          border: "#1B2331",
        },
        iceWhite: {
          DEFAULT: "#F4F7FB",
          light: "#FFFFFF",
          muted: "#94A3B8",
        },
        auroraGreen: {
          DEFAULT: "#38BDF8",
          hover: "#7DD3FC",
          glow: "#818CF8",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-plus-jakarta)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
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
