import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070b",
        steel: "#0a0f17",
        iron: "#161d28",
        fog: "#9aa7b4",
        mist: "#c9d4de",
        bone: "#eef2f6",
        crimson: {
          DEFAULT: "#c01620",
          bright: "#e23b3b",
          deep: "#7c0d14",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        ultra: "0.42em",
        mega: "0.6em",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.82" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-5%,-5%)" },
          "30%": { transform: "translate(3%,-8%)" },
          "50%": { transform: "translate(-4%,6%)" },
          "70%": { transform: "translate(6%,3%)" },
          "90%": { transform: "translate(-3%,4%)" },
        },
      },
      animation: {
        flicker: "flicker 4s ease-in-out infinite",
        grain: "grain 1.2s steps(2) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
