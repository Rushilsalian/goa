/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        goa: {
          dark: '#080C14',
          navy: '#0E1726',
          card: '#131F33',
          cardHover: '#182740',
          border: '#1F2E47',
          orange: '#FF6B35',
          orangeHover: '#FA581A',
          amber: '#F59E0B',
          teal: '#0D9488',
          tealLight: '#14B8A6',
          sand: '#FDE68A',
          ocean: '#0284C7',
          oceanLight: '#38BDF8',
          textMuted: '#94A3B8',
          textLight: '#F1F5F9',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 30px -5px rgba(255, 107, 53, 0.35)',
        'glow-teal': '0 0 30px -5px rgba(20, 184, 166, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, rgba(8,12,20,0.4) 0%, rgba(8,12,20,0.85) 60%, rgba(8,12,20,1) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
        'sunset-gradient': 'linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%)',
        'teal-gradient': 'linear-gradient(135deg, #0D9488 0%, #0284C7 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}

