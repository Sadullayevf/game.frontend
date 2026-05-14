module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: '#00f5ff',
      },
      boxShadow: {
        neon: '0 0 20px rgba(0,245,255,0.08)',
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(90deg, rgba(0,245,255,0.06), rgba(0,255,200,0.04))',
      },
    },
  },
  plugins: [],
}
