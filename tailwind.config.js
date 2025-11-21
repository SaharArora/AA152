/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'anime-white': '#FFEEF8',
        'exotic-tan': '#D4A574',
      },
      keyframes: {
        'snap': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.95)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'snap': 'snap 0.3s ease-in-out',
        'fade-in': 'fade-in 0.5s ease-out',
      }
    },
  },
  plugins: [],
}
