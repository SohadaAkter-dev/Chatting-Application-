/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
      poppins: ['Poppins', "sans-serif;"],
      nunito: ['Nunito', "sans-serif;"],
    },
    colors:{
      primary:"#0239B0",
      secondary:"#33bef0",
      third:"#000",
      fourth:"#fff",
      fifth:"#B31312"
    }
  }
},
  plugins: [require('tailwind-scrollbar')], 
}

