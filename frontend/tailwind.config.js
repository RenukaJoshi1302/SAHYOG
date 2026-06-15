/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f2f7f2', 100: '#e0ece0', 200: '#c3d9c2', 300: '#9bbf9a',
          400: '#6ea06d', 500: '#4d8550', 600: '#3b6b3e', 700: '#305634',
          800: '#284629', 900: '#213a22', 950: '#0e1f0f'
        },
        earth: {
          50: '#fdf8f0', 100: '#faeedd', 200: '#f3d9b5', 300: '#ebbe84',
          400: '#e09c50', 500: '#d4812c', 600: '#be6720', 700: '#9d4f1b',
          800: '#7f3f1c', 900: '#69351a'
        },
        forest: { 900: '#0a1a0b', 800: '#122214', 700: '#1a3020' }
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")"
      }
    },
  },
  plugins: [],
}
