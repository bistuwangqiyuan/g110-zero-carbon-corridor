import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.mdx',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
        '2xl': '3rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        // Brand identity tokens (OKLCH approximations in hex)
        corridor: {
          deep: '#0B1B2B',
          night: '#102942',
          dusk: '#1B3A5C',
          fog: '#2C4A6E',
        },
        solar: {
          gold: '#F5C342',
          amber: '#E89A2C',
          ember: '#C76B14',
          glow: '#FFE9A8',
        },
        wind: {
          cyan: '#4FB3CC',
          deep: '#2C6587',
          mist: '#A6CFDB',
        },
        storage: {
          violet: '#8E5BD8',
          plum: '#5C3992',
        },
        charge: {
          green: '#28C172',
          deep: '#176B40',
        },
        grid: {
          silver: '#B5BFC8',
          steel: '#7A8896',
        },
        risk: {
          red: '#D9434A',
          amber: '#E8A724',
          green: '#21A865',
        },
        ink: {
          50: '#F7FAFC',
          100: '#E6EDF3',
          200: '#C9D5E1',
          300: '#A0B2C6',
          400: '#7388A0',
          500: '#506478',
          600: '#3B4C5E',
          700: '#2A3947',
          800: '#1B2832',
          900: '#101921',
          950: '#070C12',
        },
      },
      fontFamily: {
        display: ['"Noto Serif SC"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['"Noto Sans SC"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-xl': ['clamp(2.75rem, 6vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 3.75rem)', { lineHeight: '1.1' }],
        'display-md': ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.15' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      backgroundImage: {
        'corridor-hero': 'linear-gradient(135deg, #0B1B2B 0%, #1B3A5C 45%, #2C6587 75%, #F5C342 130%)',
        'solar-aurora': 'radial-gradient(ellipse at top, rgba(245,195,66,0.35), transparent 60%)',
        'wind-stream': 'linear-gradient(90deg, transparent, rgba(79,179,204,0.18), transparent)',
        'corridor-grid':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      boxShadow: {
        elevate: '0 1px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.04) inset',
        glow: '0 0 32px rgba(245, 195, 66, 0.35)',
        wind: '0 0 32px rgba(79, 179, 204, 0.25)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
