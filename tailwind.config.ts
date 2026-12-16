import type { Config } from "tailwindcss";

/**
 * Paleta «Enfoque» (neutros fríos, acentos sobrios) con temas.
 * Todos los colores son variables CSS (canales RGB) definidas en globals.css:
 *  - modo claro/oscuro con la clase `dark` en <html>
 *  - acento principal según `data-accent` (verde, amarillo, morado, azul, rosa)
 * Nombres semánticos: `ink` = fondo, `parchment` = texto, `surface` = tarjetas, `accent` = acento elegido.
 */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: v("ink"), 2: v("ink-2") },
        surface: { DEFAULT: v("surface"), 2: v("surface-2"), 3: v("surface-3") },
        parchment: { DEFAULT: v("text"), dim: v("text-dim"), faint: v("text-faint") },
        line: v("line"),
        accent: { DEFAULT: v("accent"), deep: v("accent-deep"), soft: v("accent-soft") },
        sky: { DEFAULT: v("sky"), deep: v("sky-deep"), soft: v("sky-soft") },
        terra: { DEFAULT: v("terra"), deep: v("terra-deep"), soft: v("terra-soft") },
        lavender: { DEFAULT: v("lavender"), deep: v("lavender-deep"), soft: v("lavender-soft") },
        "on-accent": v("on-accent"),
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      boxShadow: {
        soft: "0 8px 24px -16px rgb(var(--shadow) / 0.16), 0 1px 3px -1px rgb(var(--shadow) / 0.06)",
        glow: "0 6px 16px -10px rgb(var(--accent) / 0.45)",
      },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
export default config;
