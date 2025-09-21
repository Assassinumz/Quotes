/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './screens/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: 'Roboto-Regular',
        open: 'OpenSans',
        mono: 'RobotoMono',
        monoMed: 'RobotoMono-Medium',
        lora: 'Lora',
        loraMed: 'Lora-Medium',
      },
      colors: {
        primary: '#08ffc8',
        background: "#0A0D1A"
      }
    },
  },
  plugins: [],
  presets: [require('nativewind/preset')],
};
