/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fbf4f5',
          100: '#f5e6e8',
          200: '#ebd0d4',
          300: '#d7abb2',
          400: '#be7d87',
          500: '#a35560',
          600: '#8c404b',
          700: '#72313a',
          800: '#58181f', // Deep cinematic red
          900: '#431217',
          950: '#2c080b',
        },
        cream: {
          50: '#fbfbfa',
          100: '#fcfcf9', // Warm cream background
          200: '#f5f2e9',
          300: '#ede8d9',
          400: '#dbd4c0',
          500: '#bfb69b',
          600: '#9e9477',
          700: '#7e755a',
          800: '#645d47',
          950: '#221f18',
        },
        gold: {
          50: '#fbf9f4',
          100: '#f6f0df',
          200: '#ecdcb6',
          300: '#dec286',
          400: '#cca559',
          500: '#c5a880', // Soft gold accent
          600: '#a3845c',
          700: '#806443',
          800: '#614b31',
          950: '#241a0f',
        },
        accentPink: {
          50: '#fdf7f7',
          100: '#faeaea',
          200: '#f6d9d9',
          300: '#eebfbf',
          400: '#e19d9d',
          500: '#dca5a5', // Muted pink
          600: '#b87c7c',
          700: '#9b5d5d',
          950: '#2d1414',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        handwritten: ['Caveat', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'film-grain': 'grain 8s steps(10) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(1.5deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0)' },
          '75%': { transform: 'translate(-5%, -15%)' },
          '90%': { transform: 'translate(10%, 10%)' },
        }
      }
    },
  },
  plugins: [],
}
