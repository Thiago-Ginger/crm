/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ginger: {
          50: '#FFF6EC',
          100: '#FFEBD3',
          200: '#FFD4A6',
          300: '#FFBC78',
          400: '#FFA34B',
          500: '#F48120',
          600: '#DB6F16',
          700: '#B85A12',
          800: '#93460F',
          900: '#783A0C'
        },
        brand: {
          primary: '#F48120',
          secondary: '#FFC857',
          accent: '#FFD28A',
          dark: '#5F6368',
          slate: '#2F3437'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 8px 32px rgba(17, 24, 39, 0.08)'
      },
      backdropBlur: {
        xs: '2px'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
}
