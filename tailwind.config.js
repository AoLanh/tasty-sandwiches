/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'erode': ['Erode', 'serif']
      },
      colors: {
        'custom-yellow': "#E6B800",
        'tasty-yellow': "#FFCF1D",
        'blood-red' : "#660000",
        'custom-brown': '#6c584c',
        'beige': "#F4DFBA"
      }
    },
  },
  plugins: [],
} 