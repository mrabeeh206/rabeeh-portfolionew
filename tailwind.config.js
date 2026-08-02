/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  safelist: [
    {
      pattern: /(bg|text|border|from|to|ring|shadow)-(accent|violet|cyan|amber|rose)(\/(5|10|15|20|30|40|50|90))?/,
      variants: ['hover', 'group-hover', 'focus'],
    },
  ],
  theme: {
    extend: {
      colors: {
        base: '#090909',
        surface: '#0f0f0f',
        panel: '#131313',
        accent: '#E50914',
        accentDim: '#8f0710',
        accentGlow: 'rgba(229, 9, 20, 0.35)',
        violet: '#8B5CF6',
        amber: '#FFB020',
        cyan: '#22D3EE',
        rose: '#FB4570',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(circle at center, rgba(229,9,20,0.25) 0%, rgba(229,9,20,0) 70%)',
        'grain-gradient':
          'linear-gradient(180deg, #090909 0%, #0d0d0d 50%, #090909 100%)',
        'aurora':
          'radial-gradient(circle at 20% 20%, rgba(229,9,20,0.35), transparent 45%), radial-gradient(circle at 80% 30%, rgba(139,92,246,0.3), transparent 45%), radial-gradient(circle at 50% 80%, rgba(34,211,238,0.25), transparent 45%)',
        'multi-gradient': 'linear-gradient(120deg, #E50914 0%, #8B5CF6 45%, #22D3EE 100%)',
        'warm-gradient': 'linear-gradient(120deg, #E50914 0%, #FB4570 50%, #FFB020 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(229, 9, 20, 0.25)',
        'glow-lg': '0 0 80px rgba(229, 9, 20, 0.35)',
        'glow-violet': '0 0 50px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 50px rgba(34, 211, 238, 0.3)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse-slow': 'spin-reverse 16s linear infinite',
        marquee: 'marquee 30s linear infinite',
        blink: 'blink 1s step-end infinite',
        'gradient-shift': 'gradient-shift 6s ease infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        wiggle: 'wiggle 5s ease-in-out infinite',
        'aurora-drift': 'aurora-drift 18s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-24px) translateX(12px)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.08)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'aurora-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(4%, -6%) scale(1.1)' },
          '66%': { transform: 'translate(-5%, 4%) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
}
