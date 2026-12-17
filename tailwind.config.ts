import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0D0D0D",      // Dark charcoal, not pitch black
        surface: "#1A1A1A",   
        gold: "#D4AF37",      // Premium gold
        velvet: "#8B0000",    // Deep red seats
        wood: "#2E1F18",      // Warm dark wood
        neon: {
          cyan: "#00E5FF",    // Keep for the screen glow
          violet: "#7C4DFF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;