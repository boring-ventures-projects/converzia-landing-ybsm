import type { Config } from "tailwindcss";
import flattenColorPalette from "tailwindcss/lib/util/flattenColorPalette";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        'converzia-lime': 'hsl(var(--converzia-lime))',
        'converzia-dark': 'hsl(var(--converzia-dark))',
        'converzia-light': 'hsl(var(--converzia-light))',
      },
      animation: {
        aurora: "aurora 60s linear infinite",
        marquee: "marquee var(--duration, 40s) linear infinite",
        "marquee-reverse": "marquee-reverse var(--duration, 40s) linear infinite",
        "pulse-halo": "pulse-halo 2s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        aurora: {
          from: {
            backgroundPosition: "50% 50%, 50% 50%",
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%",
          },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        "pulse-halo": {
          "0%, 100%": {
            transform: "scale(1)",
            opacity: "0.4",
          },
          "50%": {
            transform: "scale(1.08)",
            opacity: "0.8",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            transform: "scale(1)",
            opacity: "0.2",
          },
          "50%": {
            transform: "scale(1.04)",
            opacity: "0.5",
          },
        },
      },
      transitionDuration: {
        'smooth': '300ms',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'elegant': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [
    animate,
    // Plugin para agregar variables CSS de colores
    function addVariablesForColors({ addBase, theme }: any) {
      let allColors = flattenColorPalette(theme("colors"));
      let newVars = Object.fromEntries(
        Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
      );
      addBase({
        ":root": newVars,
      });
    },
    // Plugin para optimizar CSS
    function optimizeCSS({ addUtilities, theme }: any) {
      const newUtilities = {
        '.transform-gpu': {
          'transform': 'translateZ(0)',
          'will-change': 'transform',
        },
        '.transition-smooth': {
          'transition': 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
        '.scroll-mt-28': {
          'scroll-margin-top': '7rem',
        },
        '.scroll-mt-32': {
          'scroll-margin-top': '8rem',
        },
        // Line clamp utilities
        '.line-clamp-1': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '1',
        },
        '.line-clamp-2': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
        },
        '.line-clamp-3': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '3',
        },
        '.line-clamp-4': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '4',
        },
        '.line-clamp-5': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '5',
        },
        '.line-clamp-6': {
          'overflow': 'hidden',
          'display': '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '6',
        },
      };
      addUtilities(newUtilities);
    },
  ],
  // Optimizaciones de producción
  future: {
    hoverOnlyWhenSupported: true,
  },
  // Reducir CSS no utilizado
  safelist: [
    'bg-converzia-lime',
    'text-converzia-lime',
    'border-converzia-lime',
    'ring-converzia-lime',
  ],
};

export default config;
