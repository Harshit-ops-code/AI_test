/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Organic Warm Palette
        background: {
          50: '#ffffff',
          100: '#fdf8f4', // Soft Cream
          200: '#f9eee5',
          300: '#f2dac9',
          900: '#1a1a1a',
          950: '#000000',
        },
        primary: {
          50: '#fff4ed',
          100: '#ffeadb',
          200: '#ffd0b3',
          300: '#ffa77d',
          400: '#ff782d', // Main Orange
          500: '#ff5c00',
          600: '#e64a00',
          700: '#bf3600',
          800: '#912a00',
          900: '#732200',
          950: '#431400',
        },
        surface: {
          50: '#ffffff',
          100: '#fafafa',
          200: '#f4f4f4',
        },
        text: {
          DEFAULT: '#1a1a1a',
          muted: '#666666',
          subtle: '#999999',
        },
        // Support for orange gradients
        organic: {
          peach: '#fdf8f4',
          orange: '#ff782d',
          amber: '#ffb457',
        }
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        display: ['"Instrument Serif"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #1e293b 0deg, #0f172a 180deg, #1e293b 360deg)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwind-scrollbar'),
  ],
}