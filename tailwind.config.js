/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF6EE',
          light: '#FDFBF6',
          deep: '#F2E9D8',
        },
        champagne: {
          DEFAULT: '#EFE3CA',
          light: '#F7F0E2',
          warm: '#E5D3AF',
        },
        gold: {
          light: '#E9CF8B',
          DEFAULT: '#B8913E',
          antique: '#9A7428',
          deep: '#7A5919',
          shimmer: '#F5E4B2',
        },
        maroon: {
          light: '#862B3D',
          DEFAULT: '#5E1626',
          royal: '#4B101D',
          deep: '#330812',
        },
        blush: {
          light: '#F8ECEC',
          DEFAULT: '#EAD0D2',
          rose: '#D5A7AC',
        },
        leaf: {
          light: '#8FA07E',
          DEFAULT: '#5D6F4E',
          deep: '#3E4D33',
        },
        ink: {
          DEFAULT: '#2E1E19',
          muted: '#654F46',
          soft: '#8D776C',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -20px rgba(59, 14, 24, 0.22), 0 8px 24px -10px rgba(154, 116, 40, 0.14)',
        gold: '0 10px 30px -10px rgba(184, 145, 62, 0.35)',
        card: '0 16px 40px -18px rgba(46, 30, 25, 0.18)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #9A7428 0%, #D9BA6D 32%, #F5E4B2 50%, #C8A24B 72%, #8A651D 100%)',
        'maroon-gradient': 'linear-gradient(160deg, #6B1A2B 0%, #4E111E 52%, #340812 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FDFBF6 0%, #FAF4E8 50%, #F3E9D6 100%)',
      },
    },
  },
  plugins: [],
}
