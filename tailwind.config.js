/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0f172a", // Slate 900
        accent: "#fbbf24", // Amber 400
      }
    },
  },
  plugins: [],
}