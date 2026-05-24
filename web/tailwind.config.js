/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#08080f',
        foreground: '#f1f5f9',
        primary: {
          DEFAULT: '#818cf8',
          hover: '#6366f1',
        },
        secondary: {
          DEFAULT: '#2dd4bf',
          hover: '#14b8a6',
        },
      }
    },
  },
  plugins: [],
}
