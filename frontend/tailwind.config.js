const typography = require('@tailwindcss/typography');

module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.12)',
      },
      backgroundImage: {
        'glass-gradient': 'radial-gradient(circle at top left, rgba(59,130,246,0.16), transparent 36%), radial-gradient(circle at bottom right, rgba(168,85,247,0.12), transparent 34%)',
      },
    },
  },
  plugins: [typography],
};
