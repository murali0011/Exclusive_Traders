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
        gray: '#a0b0c0',
      },
      boxShadow: {
        'neon': '0 0 10px #00ffcc, 0 0 20px #00ffcc',
        'neon-hover': '0 0 20px #00ffcc, 0 0 40px #00ffcc',
      },
    },
  },
  plugins: [],
}