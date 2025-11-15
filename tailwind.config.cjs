const path = require('node:path');

const theme = {
  extend: {
    colors: {
      brand: {
        50: '#f5fbff',
        100: '#e0f2ff',
        200: '#b9e2ff',
        300: '#82caff',
        400: '#47aaff',
        500: '#1b86ff',
        600: '#0f67db',
        700: '#0c52b1',
        800: '#0e458b',
        900: '#0f386f'
      }
    },
    borderRadius: {
      xl: '1.25rem'
    }
  }
};

module.exports = {
  content: [
    path.join(__dirname, 'apps/**/*.{html,vue,ts,js}'),
    path.join(__dirname, 'packages/**/*.{html,vue,ts,js}')
  ],
  theme,
  plugins: []
};

module.exports.theme = theme;
