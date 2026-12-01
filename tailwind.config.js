/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          base: '#0b0806',
          card: 'rgba(28, 20, 14, 0.6)',
          line: 'rgba(255, 255, 255, 0.08)',
        },
        ember: {
          300: '#ffb27a',
          400: '#ff8a3d',
          500: '#ff6b00',
          600: '#e65f00',
        },
      },
      boxShadow: {
        ember: '0 0 28px -4px rgba(255, 107, 0, 0.45)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.07)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
