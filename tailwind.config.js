/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        handwritten: ['"Patrick Hand"', 'cursive'],
        body: ['Quicksand', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        sway: 'sway 3s ease-in-out infinite',
        'sway-delayed': 'sway 3.5s ease-in-out infinite 0.5s',
        'sway-slow': 'sway 4s ease-in-out infinite 1s',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '25%': { transform: 'rotate(4deg)' },
          '50%': { transform: 'rotate(-2deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
}