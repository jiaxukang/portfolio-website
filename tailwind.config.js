/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          base: '#0a0a12',
          raised: '#12121c',
          overlay: '#1a1a2e',
        },
        cyan: {
          DEFAULT: '#22d3ee',
          soft: 'rgba(34, 211, 238, 0.4)',
        },
        electric: '#4db5ff',
        violet: {
          DEFAULT: '#a78bfa',
          soft: 'rgba(167, 139, 250, 0.4)',
        },
        nebula: '#8b5cf6',
        ink: {
          primary: '#e8eaf6',
          secondary: 'rgba(232, 234, 246, 0.72)',
          muted: 'rgba(232, 234, 246, 0.48)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #22d3ee 0%, #4db5ff 45%, #a78bfa 100%)',
        'nebula-glow':
          'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(139, 92, 246, 0.14) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 85% 15%, rgba(34, 211, 238, 0.09) 0%, transparent 60%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(77, 181, 255, 0.06) 0%, transparent 60%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.35)',
        'glow-violet': '0 0 24px rgba(167, 139, 250, 0.35)',
        'glow-sm': '0 0 12px rgba(34, 211, 238, 0.25)',
        neon: '0 0 18px rgba(34, 211, 238, 0.3), 0 0 42px rgba(167, 139, 250, 0.18)',
        card: '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
