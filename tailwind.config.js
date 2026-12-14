/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      colors: {
        paper: "var(--color-paper)",
        surface: "var(--color-surface)",
        stone: {
          150: "var(--color-stone-150)",
          250: "var(--color-stone-250)",
          350: "var(--color-stone-350)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          muted: "var(--color-ink-muted)",
          subtle: "var(--color-ink-subtle)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          solid: "var(--color-accent-solid)",
          hover: "var(--color-accent-hover)",
          tint: "var(--color-accent-tint)",
        },
      },
    },
  },
  plugins: [],
};
