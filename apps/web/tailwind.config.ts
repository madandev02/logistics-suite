import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          background: '#07111B',
          surface: '#0E1726',
          card: '#111C2D',
          border: 'rgba(255,255,255,.08)',
          primary: '#2563EB',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          text: '#FFFFFF',
          muted: '#94A3B8'
        }
      },
      borderRadius: {
        xl: '14px'
      },
      boxShadow: {
        soft: '0 20px 45px rgba(0, 0, 0, 0.24)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        fadeUp: 'fadeUp 0.35s ease-out'
      }
    }
  },
  plugins: []
} satisfies Config;