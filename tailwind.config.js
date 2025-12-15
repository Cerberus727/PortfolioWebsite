/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#07090f',      // near-black, neutral cinematic base
          secondary: '#0b132b', // deep navy accent
          card: '#0f1220',     // slightly elevated card background
          border: '#1a2847',   // subtle dark border
          text: '#e5e7eb',     // off-white for body text
          muted: '#9ca3af',    // muted secondary text
        },
        aurora: {
          cyan: '#00e5ff',     // desaturated cyan
          violet: '#8b5cf6',   // desaturated violet (purple)
          blue: '#2563eb',     // desaturated blue
        },
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.3)',
        'soft-lg': '0 8px 24px rgba(0, 0, 0, 0.4)',
        'glow-cyan': '0 0 12px rgba(0, 229, 255, 0.3)',
        'glow-violet': '0 0 12px rgba(139, 92, 246, 0.3)',
        'glow-blue': '0 0 12px rgba(37, 99, 235, 0.3)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'aurora-float': 'auroraFloat 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.8)' },
        },
        auroraFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
