/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#f5d060',
          400: '#e8c97a',
          500: '#c9a84c',
          600: '#a07830',
          700: '#7c5a1e',
          800: '#5a3e10',
          900: '#3a2608',
        },
        dark: {
          DEFAULT: '#0d0d0d',
          2: '#111118',
          3: '#1a1a2e',
          4: '#16213e',
        },
        cream: {
          DEFAULT: '#faf7f0',
          2: '#f5f0e8',
          3: '#ede8de',
        },
        primary: {
          50:  '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #a07830 100%)',
        'dark-gradient': 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #4a1d96 0%, #c026d3 50%, #c9a84c 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite 2s',
        'shimmer': 'shimmer 4s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'gold': '0 8px 32px rgba(201,168,76,0.25)',
        'gold-lg': '0 20px 60px rgba(201,168,76,0.35)',
        'luxury': '0 40px 80px rgba(0,0,0,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.08)',
        'card-hover': '0 40px 80px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
};
