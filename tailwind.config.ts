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
        background: "#050505",
        "bg-secondary": "#101010",
        "card-bg": "#151515",
        "card-hover": "#1c1c1c",
        "border-subtle": "#262626",
        "border-muted": "#303030",
        "text-primary": "#FFFFFF",
        "text-secondary": "#A0A0A0",
        "text-muted": "#707070",
      },
      fontFamily: {
        serif: [
          '"Cormorant Garamond"',
          '"Playfair Display"',
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
        sans: [
          '"Inter"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          '"SFMono-Regular"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        widest: "0.2em",
        ultra: "0.28em",
      },
      boxShadow: {
        glow: "0 0 35px -5px rgba(255, 255, 255, 0.08)",
        "subtle-card": "0 8px 30px rgba(0, 0, 0, 0.8)",
      },
    },
  },
  plugins: [],
};
export default config;
