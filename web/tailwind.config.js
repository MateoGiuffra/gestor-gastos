/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#051005', // Very dark green/black
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#50C878', // Emerald Green
          hover: '#45b36b',
        },
        secondary: {
          DEFAULT: '#FFD700', // Gold
          hover: '#e6c200',
        },
        expense: '#FF4500', // Orange-Red
        income: '#50C878', // Emerald Green
      }
    },
  },
  plugins: [],
}
