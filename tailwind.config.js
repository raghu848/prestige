/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // warm espresso
        slate: {
          50: '#F4EFE6', 100: '#EAE3D7', 200: '#D8CFC0', 300: '#BFB5A6', 400: '#9B9184', 450: '#90867A', 500: '#746B60', 600: '#554E45', 700: '#38322B', 800: '#24201B', 900: '#1A1714', 950: '#110F0D',
        },
        // bronze
        amber: {
          50: '#FBF5EE', 100: '#F4E6D6', 200: '#E9CFB2', 300: '#DBB48C', 400: '#CC9B6C', 450: '#C08D5C', 500: '#B07C4C', 600: '#93623A', 700: '#754D2E', 800: '#563922', 900: '#3A2617', 950: '#20150C',
        },
        // sand neutrals
        gray: {
          50: '#F4EFE6', 100: '#E9E1D4', 200: '#D9CEBD', 300: '#C0B4A2', 400: '#8D8376', 450: '#6C6459', 500: '#534D44', 600: '#3D3832', 700: '#27231F', 800: '#191613', 900: '#171411', 950: '#0F0D0B',
        },
        prestige: {
          gold: '#B8875A',
          navy: '#171411',
          cream: '#F1EADF',
          dark: '#121212',
          accent: '#B08D57',
          'gold-alt': '#C4843B',
          'gold-soft': '#E8C97A',
          'wood-light': 'rgba(245, 225, 185, 0.85)',
          'wood-dark': '#3D1A0A',
          'wood-darkest': '#1A0800',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        playfair: ['var(--font-playfair)', 'serif'],
        display: ['var(--font-playfair)', 'serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        'cormorant-garamond': ['var(--font-cormorant-garamond)', 'serif'],
        bebas: ['var(--font-bebas)', 'cursive'],
        outfit: ['var(--font-outfit)', 'sans-serif'],
        'dm-serif': ['var(--font-dm-serif)', 'serif'],
        'open-sans': ['var(--font-open-sans)', 'sans-serif'],
        merriweather: ['var(--font-merriweather)', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'slow-zoom': 'slowZoom 14s ease-out forwards',
        'scan-line': 'scanLine 2s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.15)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      boxShadow: {
        'hero-primary': '0 10px 30px rgba(232, 201, 122, 0.3)',
        'hero-primary-hover': '0 15px 45px rgba(232, 201, 122, 0.5)',
        'search-card': '0 20px 60px rgba(0, 0, 0, 0.5)',
        'tab-active': '0 4px 20px rgba(232, 201, 122, 0.4)',
      },
    },
  },
  plugins: [],
}






