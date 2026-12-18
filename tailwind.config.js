/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF7F2',
        linen: '#F2ECE1',
        parchment: '#E7DDD0',
        ink: '#1F1A17',
        cedar: '#4A3F35',
        taupe: '#7A6D61',
        amber: {
          glow: '#D48C46',
          burnished: '#B86B35',
          deep: '#8E4D22',
        },
        sage: {
          DEFAULT: '#5E6B58',
          soft: '#DDE2D8',
        },
        terracotta: '#C87D55',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        warm: '0 14px 40px -12px rgba(31, 26, 23, 0.08)',
        'warm-lg': '0 24px 60px -16px rgba(31, 26, 23, 0.14)',
      },
    },
  },
  plugins: [],
};
