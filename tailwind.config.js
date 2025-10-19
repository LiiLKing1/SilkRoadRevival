import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Perpetua', ...defaultTheme.fontFamily.serif],
      },
      screens: {
        'xs': '375px',
        ...defaultTheme.screens,
      },
    },
  },
  plugins: [],
}