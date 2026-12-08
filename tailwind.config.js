/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        'aaaa-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // Hero: sticker bob, and the half-ring O's rising one slot while spinning 180°
        'hero-bob': {
          '0%, 100%': { translate: '0 0' },
          '50%': { translate: '0 -6px' },
        },
        'hero-o-cycle': {
          '0%, 30%': { transform: 'translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateY(var(--rise)) rotate(180deg)' },
        },
        // Sticker flung at the screen: starts huge (close to the viewer), slaps flat, squashes and settles
        'slap': {
          '0%': { opacity: '0', scale: '3.2', rotate: '-24deg' },
          '45%': { opacity: '1', scale: '0.88', rotate: '-3deg' },
          '60%': { scale: '1.08' },
          '75%': { scale: '0.97' },
          '100%': { opacity: '1', scale: '1', rotate: '-12deg' },
        },
      },
      animation: {
        'slap': 'slap 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) both',
        'aaaa-scroll': 'aaaa-scroll 45s linear infinite',
        'hero-bob': 'hero-bob 2.4s ease-in-out infinite',
        'hero-o-cycle': 'hero-o-cycle 2.6s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
}
