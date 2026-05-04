/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#041a0e',
          card: '#0a2e18',
          surface: '#0d3b20',
        },
        green: {
          main: '#16a34a',
          bright: '#4ade80',
          mid: '#22c55e',
        },
        text: {
          primary: '#ffffff',
          muted: '#86efac',
        },
        border: 'rgba(34,197,94,0.15)',
        alert: {
          red: '#f87171',
        },
        gold: '#fbbf24',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
