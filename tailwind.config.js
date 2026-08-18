/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        quiz: {
          purple: '#6C3CE1',
          pink: '#E91E8C',
          violet: '#9B51E0',
          blue: '#2D9CDB',
          green: '#27AE60',
          red: '#EB5757',
          orange: '#F2994A',
          yellow: '#F2C94C',
          dark: '#1A1A2E',
          darker: '#0F0F1A',
          card: '#16213E',
          surface: '#1E2A4A',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C3CE1 0%, #E91E8C 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0F0F1A 0%, #1A1A2E 100%)',
        'gradient-card': 'linear-gradient(145deg, #16213E 0%, #1E2A4A 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-in': 'bounceIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'confetti-fall': 'confettiFall 3s ease-in-out infinite',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
