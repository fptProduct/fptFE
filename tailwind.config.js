import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        ricolageGrotesque: ['Bricolage Grotesque"', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1rem',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
        'color-primary': {
          0: '#D6EEFF',
          10: '#83D5FF',
          30: '#0064FD',
          40: '#084DC5',
        },
        'color-neutral': {
          10: '#F2F2F7',
          20: '#E2E2EF',
          30: '#BDBDCE',
          40: '#9494A4',
          50: '#575764',
          60: '#43434B',
          70: '#292A2D',
          80: '#121314',
        },
        'color-surface': {
          0: '#1D1B20',
          10: '#F2F4F8',
          20: '#F8FAFF',
        },
        'color-yellow': {
          10: '#FFA827',
        },
        'color-stroke': '#79747E',
        'color-separators': '#C6C6C8',
        'surface-variant': '#49454F',
        'color-yellow': '#FFCC00',
        'color-red': '#FF383C',
        'color-gray-a': '#404040',
        'color-green': {
          10: '#20BA46',
          20: '#143D25'
        },
        'color-blue': {
          10: '#005BEA',
        },
      },
      fontSize: {
        'h1-bold': [
          '48px',
          {
            fontWeight: '700',
            lineHeight: 'normal',
          },
        ],
        'h2-bold': [
          '32px',
          {
            fontWeight: '700',
            lineHeight: 'normal',
          },
        ],
        'h3-bold': [
          '28px',
          {
            fontWeight: '700',
            lineHeight: 'normal',
          },
        ],
        'h4-bold': [
          '24px',
          {
            fontWeight: '700',
            lineHeight: 'normal',
          },
        ],
        'body-medium': [
          '16px',
          {
            fontWeight: '500',
            lineHeight: '24px',
          },
        ],
        'body-semibold': [
          '16px',
          {
            fontWeight: '600',
          },
        ],
        'body-large-semibold': [
          '18px',
          {
            fontWeight: '600',
          },
        ],
        'body-large-medium': [
          '18px',
          {
            fontWeight: '500',
          },
        ],
        'body-regular': [
          '16px',
          {
            fontWeight: '400',
            lineHeight: '24px',
          },
        ],
        'medium-regular': [
          '20px',
          {
            fontWeight: '400',
            lineHeight: '28px',
          },
        ],
        'hero-semibold': [
          '57px',
          {
            fontWeight: '600',
            lineHeight: 'normal',
          },
        ],
        'hero-bold': [
          '57px',
          {
            fontWeight: '700',
            lineHeight: 'normal',
          },
        ],
        'body-small-semibold': [
          '14px',
          {
            fontWeight: '600',
            lineHeight: '22px',
          },
        ],
        'body-small-regular': [
          '14px',
          {
            fontWeight: '400',
            lineHeight: '22px',
          },
        ],
        'body-small-medium': [
          '14px',
          {
            fontWeight: '500',
            lineHeight: 'normal',
          },
        ],
        'lable-medium-regular': [
          '14px',
          {
            fontWeight: '400',
            lineHeight: 'normal',
          },
        ],
        'body-regular-semibold': [
          '16px',
          {
            fontWeight: '400',
            lineHeight: 'normal',
          },
        ],
        'medium-semibold': [
          '20px',
          {
            fontWeight: '600',
            lineHeight: '28px',
          },
        ],
        'medium-medium': [
          '20px',
          {
            fontWeight: '500',
            lineHeight: '28px',
          },
        ],
        'label-large-medium': [
          '12px',
          {
            fontWeight: '500',
            lineHeight: 'normal',
          },
        ],
        'label-large-regular': [
          '12px',
          {
            fontWeight: '400',
            lineHeight: 'normal',
          },
        ],
        'title-large-semibold': [
          '22px',
          {
            fontWeight: '600',
            lineHeight: 'normal',
          },
        ],
      },
      keyframes: {
        'fade-in': {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
        'fade-in-scale': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.8)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        'slide-in-left-fade': {
          '0%': {
            opacity: '0',
            transform: 'translateX(-50px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        'typing-show': {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
        'typing-hide': {
          '0%': {
            opacity: '1',
          },
          '100%': {
            opacity: '0',
          },
        },
      },
      animation: {
        'fade-in': 'fade-in 1s ease-out forwards',
        'fade-in-scale': 'fade-in-scale 1s ease-out forwards',
        'slide-in-left-fade': 'slide-in-left-fade 0.8s ease-out forwards',
        'typing-show': 'typing-show 0.1s ease-in forwards',
        'typing-hide': 'typing-hide 0.1s ease-in forwards',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    ({ addUtilities }) => {
      addUtilities({
        '.custom-scrollbar': {},
        '.break-words': {
          wordBreak: 'break-words',
        },
        '.container': {
          maxWidth: '1312px',
        },
        '.svg svg': {
          width: '100%',
          height: '100%',
        },
        '.flex-center': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        '.flex-col-center': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        },
        '.absolute-center': {
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        },
        '.animation-paused': {
          'animation-play-state': 'paused',
        },
      });
    },
  ],
}