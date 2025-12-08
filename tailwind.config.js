/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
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
        // UnlockEd brand colors
        "unlocked-primary": {
          50: "#FEF9E6",
          100: "#FEF1CC",
          200: "#FDE39B",
          300: "#FCD45F",
          400: "#FBC222",
          500: "#F1B51C",
          600: "#D49A16",
          700: "#B17E11",
          800: "#8E640D",
          900: "#6F4E09",
          950: "#453105",
        },
        "unlocked-secondary": {
          50: "#F3F7EC",
          100: "#E7F0D7",
          200: "#D0E5B1",
          300: "#B3D68C",
          400: "#8FC267",
          500: "#556830",
          600: "#4A5A28",
          700: "#3F4C22",
          800: "#343E1C",
          900: "#2A3116",
          950: "#1A1F0E",
        },
        "unlocked-accent": {
          50: "#E8EDE4",
          100: "#D4DDD0",
          200: "#B8C7B3",
          300: "#96B08E",
          400: "#73976B",
          500: "#203622",
          600: "#1C2F1E",
          700: "#18271A",
          800: "#141F16",
          900: "#101812",
          950: "#0A0E09",
        },
        "unlocked-gray": {
          50: "#E2E2E7",
          100: "#D0D0D8",
          200: "#B8B8C4",
          300: "#9C9CAA",
          400: "#7C7C8C",
          500: "#5C5C6E",
          600: "#4A4A5C",
          700: "#38384A",
          800: "#262638",
          900: "#181828",
          950: "#0E0E1A",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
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
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        unlocked: {
          "primary": "#000000",
          "primary-focus": "#000000",
          "primary-content": "#ffffff",

          "secondary": "#ffffff",
          "secondary-focus": "#ffffff",
          "secondary-content": "#000000",

          "accent": "#000000",
          "accent-focus": "#000000",
          "accent-content": "#ffffff",

          "neutral": "#000000",
          "neutral-focus": "#000000",
          "neutral-content": "#ffffff",

          "base-100": "#ffffff",
          "base-200": "#f8f8f8",
          "base-300": "#f0f0f0",
          "base-content": "#000000",

          "info": "#000000",
          "success": "#000000",
          "warning": "#000000",
          "error": "#000000",
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
    prefix: "",
    logs: true,
    themeRoot: ":root",
  },
}