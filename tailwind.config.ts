import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#172027",
        muted: "#5b6872",
        paper: "#f7f8f6",
        line: "#d8e0e4",
        forest: "#06483c",
        market: "#0a6b57",
        gold: "#d7a73f",
        steel: "#27343d",
        skywash: "#d9edf2"
      },
      boxShadow: {
        panel: "0 22px 60px rgba(23, 32, 39, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
