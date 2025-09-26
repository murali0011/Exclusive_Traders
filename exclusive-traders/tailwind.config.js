/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0a2540',
        secondary: '#00ffcc',
        accent: '#ff00ff',
        light: '#f0f4f8',
        dark: '#001122',
        gray: {
          100: '#f0f4f8', // Light gray variant for consistency
          500: '#a0b0c0',  // Main custom gray for borders, etc.
          700: '#6b7280',  // Darker gray for deeper shades (using Tailwind default as fallback, or customize)
        },
      },
      boxShadow: {
        'neon': '0 0 10px #00ffcc, 0 0 20px #00ffcc',
        'neon-hover': '0 0 20px #00ffcc, 0 0 40px #00ffcc',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'], // Matches index.css base font
      },
    },
  },
  plugins: [],
}