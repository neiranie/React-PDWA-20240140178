/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
      colors: {
        'obsidian': '#09070f',
        'deep-violet': '#1a0f2e',
        'mystic-purple': '#2d1b4e',
        'pale-rose': '#e8c4c4',
        'lavender-mist': '#c4afd8',
        'silver-veil': '#d4cce0',
        'dusk-violet': '#8b5cf6',
        'rose-quartz': '#e879a0',
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out 2.5s infinite',
        'float-delay2': 'float 7s ease-in-out 5s infinite',
        'pulse-slow': 'pulse 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    { pattern: /^(text|bg|border|from|to|via)-(obsidian|deep-violet|mystic-purple|pale-rose|lavender-mist|silver-veil|dusk-violet|rose-quartz)/ },
    { pattern: /\/(10|15|20|25|30|35|40|45|50|55|60|65|70|75|80)$/ },
  ],
}