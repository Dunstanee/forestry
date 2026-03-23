/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#effaf3',
          100: '#d5f2e0',
          200: '#ade4c3',
          300: '#7ad19f',
          400: '#4fbb7e',
          500: '#2d9961',
          600: '#1f7b4d',
          700: '#19633f',
          800: '#155034',
          900: '#123f2c',
        },
      },
      boxShadow: {
        soft: '0 18px 40px -20px rgba(16, 24, 40, 0.45)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

