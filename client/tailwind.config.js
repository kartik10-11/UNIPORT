/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#6E1423",      // deep maroon — Karnavati brand tone, institutional trust
        accent: "#B8860B",   // muted gold — approvals, positive actions
        warn: "#E0A458",     // amber — pending/alerts
        danger: "#C4554D",   // muted brick red — rejections/errors
        canvas: "#FBF8F3",   // warm ivory background
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
