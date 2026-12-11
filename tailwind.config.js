/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#483039',
        'obsidian-deep': '#332027',
        sandstone: '#E6C8CC',
        'sandstone-light': '#FFF8F2',
        gold: '#B88A49',
        'gold-bright': '#F4E0E3',
        brass: '#B88A49',
        ivory: '#FFF8F2',
        'ivory-soft': '#F4E0E3',
        'desert-rose': '#D991A0',
        burgundy: '#483039',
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
          'linear-gradient(135deg, #9B7137 0%, #B88A49 35%, #DFBA80 55%, #B88A49 78%, #916930 100%)',
        'gold-sheen':
          'linear-gradient(90deg, transparent 0%, rgba(255, 248, 242, 0.42) 50%, transparent 100%)',
        'sandstone-veil':
          'radial-gradient(ellipse at center, rgba(244, 224, 227, 0.45) 0%, rgba(72, 48, 57, 0) 70%)',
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
        pulseGold: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer-sweep': 'shimmerSweep 2.6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
