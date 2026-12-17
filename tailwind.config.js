/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#38251F',
        'obsidian-deep': '#281A15',
        espresso: '#38251F',
        champagne: '#EAD7BD',
        'soft-beige': '#E8D7C4',
        sandstone: '#EAD7BD',
        'sandstone-light': '#FFF8F0',
        gold: '#B88943',
        'gold-bright': '#F6E8D5',
        brass: '#B88943',
        ivory: '#FFF8F0',
        'ivory-soft': '#F5EAD9',
        'desert-rose': '#DDAA9B',
        'rose-blush': '#DDAA9B',
        burgundy: '#38251F',
        sage: '#7B8870',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'Georgia', 'serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        jost: ['"Jost"', 'sans-serif'],
        manrope: ['"Manrope"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-metallic':
          'linear-gradient(135deg, #966B2B 0%, #B88943 30%, #EAD7BD 52%, #B88943 76%, #8F6526 100%)',
        'gold-sheen':
          'linear-gradient(90deg, transparent 0%, rgba(255, 248, 240, 0.45) 50%, transparent 100%)',
        'sandstone-veil':
          'radial-gradient(ellipse at center, rgba(234, 215, 189, 0.45) 0%, rgba(56, 37, 31, 0) 70%)',
      },
      letterSpacing: {
        editorial: '0.28em',
        ritual: '0.18em',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        textShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer-sweep': 'shimmerSweep 2.6s ease-in-out infinite',
        'text-shimmer': 'textShimmer 7s ease-in-out infinite',
        'pulse-gold': 'pulseGold 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
