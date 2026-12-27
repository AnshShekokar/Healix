/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#FBF8F3",
        oat: "#F3EDE3",
        sage: "#EEF5F1",
        pine: "#0F4C45",
        "pine-dark": "#0B3934",
        "pine-deep": "#0E2E2A",
        terracotta: "#E05A47",
        "terracotta-dark": "#C84735",
        marigold: "#E9A23B",
        eucalyptus: "#2F7A5E",
        cerulean: "#2E6F95",
        plumclay: "#8C4B68",
        ink: "#162421",
        muted: "#52645F",
        sandline: "#E4DDD0",
        "sandline-strong": "#D1C7B6",
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
