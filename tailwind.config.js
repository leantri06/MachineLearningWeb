/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        subtle: 'rgb(var(--c-subtle) / <alpha-value>)',
        hoverbg: 'rgb(var(--c-hover) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        'line-strong': 'rgb(var(--c-line-strong) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          secondary: 'rgb(var(--c-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)',
          hover: 'rgb(var(--c-accent-hover) / <alpha-value>)',
          soft: 'rgb(var(--c-accent-soft) / <alpha-value>)',
          text: 'rgb(var(--c-accent-text) / <alpha-value>)',
          border: 'rgb(var(--c-accent-border) / <alpha-value>)',
        },
        sage: {
          DEFAULT: 'rgb(var(--c-sage) / <alpha-value>)',
          solid: 'rgb(var(--c-sage-solid) / <alpha-value>)',
          soft: 'rgb(var(--c-sage-soft) / <alpha-value>)',
          border: 'rgb(var(--c-sage-border) / <alpha-value>)',
        },
        sand: {
          DEFAULT: 'rgb(var(--c-sand) / <alpha-value>)',
          solid: 'rgb(var(--c-sand-solid) / <alpha-value>)',
          soft: 'rgb(var(--c-sand-soft) / <alpha-value>)',
          border: 'rgb(var(--c-sand-border) / <alpha-value>)',
        },
        clay: {
          DEFAULT: 'rgb(var(--c-clay) / <alpha-value>)',
          soft: 'rgb(var(--c-clay-soft) / <alpha-value>)',
          border: 'rgb(var(--c-clay-border) / <alpha-value>)',
        },
        mist: {
          DEFAULT: 'rgb(var(--c-mist) / <alpha-value>)',
          soft: 'rgb(var(--c-mist-soft) / <alpha-value>)',
          border: 'rgb(var(--c-mist-border) / <alpha-value>)',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 28, 26, 0.04), 0 4px 12px -4px rgba(24, 28, 26, 0.04)',
        'card-hover': '0 2px 6px rgba(24, 28, 26, 0.05), 0 10px 24px -8px rgba(24, 28, 26, 0.08)',
      },
    },
  },
  plugins: [],
};
