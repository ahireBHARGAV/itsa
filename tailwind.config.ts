import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // --- Stitch M3 Colors Injection ---
        "on-primary": "#000000",
        "on-background": "#FFFFFF",
        "surface": "#0C1017",
        "surface-container-lowest": "#090C12",
        "surface-container-low": "#0D131F",
        "surface-container": "#111827",
        "surface-container-high": "#17223B",
        "surface-container-highest": "#1E2C4F",
        "surface-bright": "#1A2542",
        "surface-dim": "#0F0F0F",
        "surface-tint": "#FFFFFF",
        "surface-variant": "#262626",
        "on-surface": "#FFFFFF",
        "on-surface-variant": "#A3A3A3",
        "inverse-surface": "#F5F5F5",
        "inverse-on-surface": "#000000",
        "outline": "#404040",
        "outline-variant": "#262626",
        "secondaryFixed": "#A3A3A3",
        "secondaryFixedDim": "#A3A3A3",
        "secondaryContainer": "#282828",
        "onSecondaryContainer": "#E5E5E5",
        "tertiary": "#C0C0C0",
        "on-tertiary": "#000000",
        "tertiary-container": "#404040",
        "on-tertiary-container": "#FFFFFF",
        "error": "#FFB4AB",
        "on-error": "#690005",
        "error-container": "#93000A",
        "on-error-container": "#FFDAD6",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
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
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
