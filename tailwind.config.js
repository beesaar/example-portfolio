/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        charcoal: '#1A1A1A',
        charcoal2: '#141018',
        violet: {
          DEFAULT: '#6D28D9',
          royal: '#7C3AED',
          neon: '#A855F7',
        },
        mist: '#F8FAFC',
        smoke: '#94A3B8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at center, rgba(168,85,247,0.18), transparent 70%)',
        'conduit-gradient': 'linear-gradient(180deg, transparent 0%, #7C3AED 15%, #A855F7 50%, #7C3AED 85%, transparent 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(168, 85, 247, 0.25)',
        'glow-sm': '0 0 18px rgba(168, 85, 247, 0.35)',
        'glow-lg': '0 0 80px rgba(124, 58, 237, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out infinite 1s',
        drift: 'drift 22s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        drift: {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-1200px) rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
