import type { Config } from "tailwindcss";

/**
 * Design system derived from the Internet Services Pro logo:
 * a rocket with a blue -> cyan -> green gradient, navy wordmark.
 *  - brand:  primary blue        (trust, telecom)
 *  - cyan:   accent / speed      (connectivity, fiber)
 *  - leaf:   secondary green     (growth, eco, "Pro")
 *  - ink:    deep navy text/bg
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dbeefe",
          200: "#bfe2fe",
          300: "#93cffd",
          400: "#60b3fa",
          500: "#3b95f6",
          600: "#1f77ec",
          700: "#1761d9",
          800: "#194faf",
          900: "#1a448a",
          950: "#152b54",
        },
        cyan: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        leaf: {
          50: "#f1fdf2",
          100: "#defae2",
          200: "#bff3c8",
          300: "#8de8a0",
          400: "#54d370",
          500: "#2eb84e",
          600: "#20963d",
          700: "#1d7634",
          800: "#1c5d2e",
          900: "#194d28",
        },
        ink: {
          DEFAULT: "#0a1628",
          50: "#f4f7fb",
          100: "#e6edf5",
          200: "#cbd9e8",
          300: "#a3bdd4",
          400: "#7498bc",
          500: "#5379a4",
          600: "#406088",
          700: "#354e6e",
          800: "#30435c",
          900: "#0a1628",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(110deg, #1761d9 0%, #06b6d4 55%, #2eb84e 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(23,97,217,0.12), rgba(6,182,212,0.10), rgba(46,184,78,0.12))",
        "hero-radial":
          "radial-gradient(1200px 600px at 70% -10%, rgba(6,182,212,0.25), transparent 60%), radial-gradient(900px 500px at 10% 10%, rgba(23,97,217,0.30), transparent 55%)",
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 18px 50px -12px rgba(6,182,212,0.45)",
        card: "0 10px 40px -12px rgba(10,22,40,0.18)",
        "card-hover": "0 24px 60px -14px rgba(23,97,217,0.32)",
      },
      borderRadius: { xl: "1rem", "2xl": "1.5rem", "3xl": "2rem" },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-24px) translateX(10px)" },
        },
        "gradient-x": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(.8)", opacity: "0.6" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        shimmer: "shimmer 2s infinite",
        "pulse-ring": "pulse-ring 2.5s cubic-bezier(0.4,0,0.2,1) infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
