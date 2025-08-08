/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // enables class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        typewriter: {
          "0%": { width: "0ch" },
          "100%": { width: "30ch" },
        },
        blink: {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "black" },
        },
      },
      animation: {
        typewriter: "typewriter 2s steps(30) 1s 1 normal both, blink 0.7s infinite",
      },
      transitionProperty: {
        'colors-bg': 'background-color, color', // smooth dark mode
      }
    },
  },
  plugins: [],
}
