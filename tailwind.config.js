/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020205',
        surface: '#0A0A0F',
        card: 'rgba(15, 15, 20, 0.7)',
        primary: {
          DEFAULT: '#00FF9D',
          glow: 'rgba(0, 255, 157, 0.3)',
        },
        secondary: {
          DEFAULT: '#8B5CF6',
          glow: 'rgba(139, 92, 246, 0.3)',
        },
        accent: '#A78BFA',
        muted: '#64748B',
        border: 'rgba(255, 255, 255, 0.08)',
        bull: '#00FF9D',
        bear: '#FF4D4D',
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'neural-flow': 'neural-flow 10s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: 0.5, filter: 'blur(10px)' },
          '50%': { opacity: 1, filter: 'blur(20px)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
