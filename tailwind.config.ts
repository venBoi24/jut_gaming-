import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b10',
        panel: '#15151e',
        brand: '#ee3e37',
        white: '#fafaf8',
        silver: '#b9bdc4',
        cyan: '#39c7ff',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Black"', 'Impact', 'sans-serif'],
        montserrat: ['Montserrat', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
