export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0c0909', 800: '#151010', 700: '#211819' },
        maroon: { DEFAULT: '#6d0f1f', light: '#94182d', dark: '#430812' },
        gold: { DEFAULT: '#c9a44c', light: '#e6c878' },
        cream: '#f3e9d6',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
};
