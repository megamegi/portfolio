/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0C0C0C',
        surface: '#141416',
        'surface-elevated': '#1B1B1F',
        gold: {
          DEFAULT: '#D4A24E',
          light: '#F0CA7A',
          dim: '#8F6B2D',
        },
        cyanGlow: '#38BDF8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0%, 0, 0)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pulse-ring': {
          '0%, 100%': { opacity: '0.45', transform: 'scale3d(0.96, 0.96, 1)' },
          '50%': { opacity: '0.9', transform: 'scale3d(1.04, 1.04, 1)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 36s linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        'spin-reverse': 'spin-reverse 24s linear infinite',
        'pulse-ring': 'pulse-ring 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
