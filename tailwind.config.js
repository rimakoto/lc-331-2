/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        sunny: {
          light: '#ffe066',
          DEFAULT: '#ffb347',
          dark: '#ff8c00',
        },
        cloudy: {
          light: '#d4e4ff',
          DEFAULT: '#a8c5ff',
          dark: '#7aa3e5',
        },
        rainy: {
          light: '#7ab8f5',
          DEFAULT: '#4a90d9',
          dark: '#2c5f8a',
        },
        thunder: {
          light: '#d4a5ff',
          DEFAULT: '#9b59b6',
          dark: '#6c3483',
        },
        pixel: {
          bg: '#1a1a2e',
          bgLight: '#16213e',
          border: '#0f3460',
          accent: '#e94560',
        },
      },
      animation: {
        'pixel-scroll': 'pixelScroll 20s linear infinite',
        'pixel-blink': 'pixelBlink 1s step-end infinite',
        'pixel-shake': 'pixelShake 0.3s ease-in-out',
        'rain-drop': 'rainDrop 1s linear infinite',
        'lightning': 'lightning 0.5s ease-in-out infinite',
        'sun-spin': 'sunSpin 8s linear infinite',
        'cloud-float': 'cloudFloat 3s ease-in-out infinite',
        'person-hop': 'personHop 0.4s ease-out',
        'hair-blow-left-light': 'hairBlowLeftLight 0.8s ease-in-out infinite',
        'hair-blow-left-strong': 'hairBlowLeftStrong 0.5s ease-in-out infinite',
        'hair-blow-right-light': 'hairBlowRightLight 0.8s ease-in-out infinite',
        'hair-blow-right-strong': 'hairBlowRightStrong 0.5s ease-in-out infinite',
        'raincoat-flap-left': 'raincoatFlapLeft 1s ease-in-out infinite',
        'raincoat-flap-right': 'raincoatFlapRight 1s ease-in-out infinite',
        'snow-float': 'snowFloat 3s ease-in-out infinite',
      },
      keyframes: {
        pixelScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pixelBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        pixelShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        rainDrop: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        },
        lightning: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        sunSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        cloudFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        personHop: {
          '0%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-16px)' },
          '50%': { transform: 'translateY(-20px)' },
          '70%': { transform: 'translateY(-12px)' },
          '100%': { transform: 'translateY(0)' },
        },
        hairBlowLeftLight: {
          '0%, 100%': { transform: 'translateX(0) skewX(0deg)' },
          '50%': { transform: 'translateX(-1px) skewX(-5deg)' },
        },
        hairBlowLeftStrong: {
          '0%, 100%': { transform: 'translateX(0) skewX(0deg)' },
          '50%': { transform: 'translateX(-3px) skewX(-15deg)' },
        },
        hairBlowRightLight: {
          '0%, 100%': { transform: 'translateX(0) skewX(0deg)' },
          '50%': { transform: 'translateX(1px) skewX(5deg)' },
        },
        hairBlowRightStrong: {
          '0%, 100%': { transform: 'translateX(0) skewX(0deg)' },
          '50%': { transform: 'translateX(3px) skewX(15deg)' },
        },
        raincoatFlapLeft: {
          '0%, 100%': { transform: 'skewX(0deg)' },
          '50%': { transform: 'skewX(-3deg)' },
        },
        raincoatFlapRight: {
          '0%, 100%': { transform: 'skewX(0deg)' },
          '50%': { transform: 'skewX(3deg)' },
        },
        snowFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-2px) rotate(180deg)' },
        },
      },
    },
  },
  plugins: [],
};
