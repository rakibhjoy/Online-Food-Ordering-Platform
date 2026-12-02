/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cream: {
          50: '#FDFCFA',
          100: '#FAF8F5',
          200: '#F2EDE4',
          300: '#E5DDD0',
        },
        ember: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          500: '#C2410C',
          600: '#B45309',
          700: '#9A3412',
          800: '#7C2D12',
          900: '#431407',
        },
        ink: {
          900: '#1C1917',
          800: '#292524',
          700: '#44403C',
          500: '#78716C',
          400: '#A8A29E',
        },
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(28, 25, 23, 0.08)',
        card: '0 2px 12px -2px rgba(28, 25, 23, 0.06)',
        elevated: '0 16px 40px -12px rgba(28, 25, 23, 0.14)',
      },
    },
  },
  plugins: [],
};

