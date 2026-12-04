import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Effective Pixel brand (see Design System "Effective Pixel").
        // The ep-* names are kept so existing pages pick up the new palette.
        'ep': {
          'black': '#0E0B14',      // ground
          'charcoal': '#17121F',   // surface
          'slate': '#211A2C',      // surface-raised
          'graphite': '#2A2236',   // line
          'line-strong': '#5C5170',
          'gray': '#8B829C',       // quiet text (passes 4.5:1 on ground)
          'silver': '#A79FB8',     // muted text
          'mist': '#C9C2D6',
          'cream': '#F4F1FA',
          'white': '#F4F1FA',      // ink
          'accent': '#2DB0F5',     // deliver blue = action color
          'accent-light': '#5CC6FA',
          'accent-dark': '#0B6FA8',
        },
        // The four squares: one color per service
        'consult': { DEFAULT: '#D3207F', text: '#F062AE' },
        'produce': { DEFAULT: '#8E2DE2', text: '#B57CF2' },
        'manage': { DEFAULT: '#6A4BF0', text: '#9C8CFF' },
        'deliver': { DEFAULT: '#2DB0F5', text: '#5CC6FA' },
      },
      fontFamily: {
        'display': ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        'body': ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        'serif': ['var(--font-serif)', 'Georgia', 'serif'],
      },
      borderRadius: {
        'ep': '10px',
        'ep-lg': '20px',
      },
      fontSize: {
        'display-2xl': ['7rem', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'display-xl': ['5.5rem', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-lg': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'reveal': 'reveal 1s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 60s linear infinite',
        'blink': 'blink 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        reveal: {
          '0%': { opacity: '0', clipPath: 'inset(0 100% 0 0)' },
          '100%': { opacity: '1', clipPath: 'inset(0 0 0 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
