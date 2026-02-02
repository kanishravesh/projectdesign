/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6", // Soft Blue
        secondary: "#64748B", // Slate Gray
        background: "#F8FAFC", // Very light gray/white for page bg
        surface: "#FFFFFF", // Pure white for cards
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Clean modern font
      }
    },
  },
  plugins: [],
}