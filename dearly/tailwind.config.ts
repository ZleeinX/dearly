import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#FFF9F7",
        softpink: "#F5E6EA",
        rose: "#E9B8C5",
        burgundy: "#8B5268",
        ink: "#3D3035",
        cream: "#F9F1E8",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
