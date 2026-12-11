/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF9',
          100: '#F9F6F0',
          200: '#F2ECE1',
          300: '#E6DDD0',
        },
        sage: {
          50: '#F3F6F4',
          100: '#E3EAE5',
          200: '#C7D6CB',
          300: '#A3BBA9',
          400: '#7D9B85',
          500: '#5F7F67',
          600: '#4A6651',
          700: '#3B5241',
        },
        forest: {
          700: '#274233',
          800: '#1D3327',
          900: '#14241B',
        },
        blush: {
          50: '#FDF6F6',
          100: '#F9EBEB',
          200: '#F1D4D4',
          300: '#E4B8B8',
          400: '#CFA0A0',
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(20, 36, 27, 0.05), 0 1px 2px -1px rgba(20, 36, 27, 0.03)',
        card: '0 4px 14px -2px rgba(20, 36, 27, 0.06)',
      },
    },
  },
  plugins: [],
};
