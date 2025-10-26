module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pastelPink: '#ffd6e8',
        softPink: '#ffb6d5',
        softPurple: '#d8c3ff'
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)', opacity: 0.95 },
          '50%': { transform: 'translateY(-12px)', opacity: 1 },
          '100%': { transform: 'translateY(0px)', opacity: 0.95 }
        },
        pop: {
          '0%': { transform: 'scale(0.95)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pop: 'pop .35s ease'
      }
    }
  },
  plugins: []
}
