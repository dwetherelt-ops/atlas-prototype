const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', ...fontFamily.sans],
      },
      colors: {
        navy: {
          50: '#eef2f7',
          100: '#cdd9e7',
          200: '#9ab3ce',
          300: '#678db6',
          400: '#34679d',
          500: '#1a4f85',
          600: '#153f6b',
          700: '#0f2e50',
          800: '#0b2545',
          900: '#071a32',
          950: '#030d1a',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0b2545 0%, #0d3060 60%, #0f3d6e 100%)',
      },
    },
  },
  plugins: [],
}
