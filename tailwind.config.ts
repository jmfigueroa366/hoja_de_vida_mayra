import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,css}"],
  theme: {
    extend: {
      colors: {
        // Canales RGB en variables CSS (base.css): permiten modo claro/oscuro
        // conservando los modificadores de opacidad (p. ej. text-cream/70).
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        navy: "rgb(var(--c-navy) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)",
        cream: "rgb(var(--c-cream) / <alpha-value>)",
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Fraunces", "Georgia", "serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
