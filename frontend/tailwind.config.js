/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      sans: ['Raleway', 'sans-serif'],
      heading: ['Raleway', 'sans-serif'],
      display: ['Raleway', 'sans-serif'],
      body: ['Raleway', 'sans-serif'],
    },
    extend: {
      colors: {
        gold: {
          50: '#fcfaf2',
          100: '#f6f1df',
          200: '#ede1be',
          300: '#dfca93',
          400: '#d4af37', // Luxurious Champagne Gold
          500: '#c29b2b',
          600: '#a77f22',
          700: '#855f1e',
          800: '#6f4e1f',
          900: '#5e421e',
          950: '#36240d',
        },
      },
    },
  },
  plugins: [],
}
