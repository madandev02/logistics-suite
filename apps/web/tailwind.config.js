/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          background: '#07111B',
          surface: '#0E1726',
          card: '#111C2D',
          border: 'rgba(255,255,255,.08)',
          primary: '#2563EB',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          text: '#FFFFFF',
          secondary: '#94A3B8'
        }
      },
      borderRadius: {
        xl2: '14px'
      },
      boxShadow: {
        soft: '0 16px 40px rgba(2, 6, 23, 0.35)'
      },
      backgroundImage: {
        'noise-grid': 'radial-gradient(circle at top, rgba(37, 99, 235, 0.16), transparent 30%), linear-gradient(180deg, rgba(7,17,27,1) 0%, rgba(7,17,27,0.98) 100%)'
      }
    }
  },
  plugins: []
};