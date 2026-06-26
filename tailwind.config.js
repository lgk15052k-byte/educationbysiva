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
        edu: {
          50: '#f0f5ff',
          100: '#e0ebff',
          200: '#c2d7ff',
          300: '#94b8ff',
          400: '#5e8fff',
          500: '#3866f2',
          600: '#2547e6',
          700: '#1d34d3',
          800: '#1e2ba9',
          900: '#1e2b86',
          950: '#121852',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
