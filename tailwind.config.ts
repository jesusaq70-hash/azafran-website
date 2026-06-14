import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        charcoal: "#111111",
        "warm-gray": "#2B2B2B",
        ivory: "#F8F5F0",
        saffron: "#D4A017",
        ember: "#E85D04",
        border: "rgba(17,17,17,0.08)",
        input: "rgba(17,17,17,0.12)",
        ring: "#D4A017",
        background: "#F8F5F0",
        foreground: "#111111",
        primary: {
          DEFAULT: "#E85D04",
          foreground: "#F8F5F0",
        },
        secondary: {
          DEFAULT: "#D4A017",
          foreground: "#111111",
        },
        muted: {
          DEFAULT: "#EFEAE2",
          foreground: "#2B2B2B",
        },
        accent: {
          DEFAULT: "#D4A017",
          foreground: "#111111",
        },
        destructive: {
          DEFAULT: "#B3261E",
          foreground: "#F8F5F0",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#111111",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#111111",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        lg: "0.25rem",
        md: "0.2rem",
        sm: "0.15rem",
      },
      maxWidth: {
        "8xl": "90rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "accordion-down": "accordion-down 0.3s ease-out",
        "accordion-up": "accordion-up 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
