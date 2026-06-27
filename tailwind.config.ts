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
        bg: "#0D0B06",
        "bg-card": "#111008",
        "bg-card-2": "#18140A",
        gold: "#C9A84C",
        "gold-muted": "#888070",
        "gold-light": "#E8D5A0",
        cream: "#F5ECD7",
        "cream-muted": "#C8BFA8",
        "border-gold": "#2A2210",
        "border-dark": "#1E1810",
        teal: "#00C9A7",
        blue: "#0092FF",
        purple: "#7C4DFF",
        red: "#FF4D6D",
        amber: "#FFB800",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-lora)", "Georgia", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse at 50% 0%, #1a1408 0%, #0D0B06 60%, #080600 100%)",
        "gold-glow":
          "radial-gradient(ellipse at center, rgba(201,168,76,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        gold: "0 0 30px rgba(201,168,76,0.3), 0 0 60px rgba(201,168,76,0.1)",
        "gold-sm": "0 0 15px rgba(201,168,76,0.2)",
        card: "0 4px 24px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
