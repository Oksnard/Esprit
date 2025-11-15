export default {
  '*.{ts,tsx,vue,js}': ['eslint --fix'],
  '*.{css,scss,pcss}': ['stylelint --fix'],
  '*.{md,json,yml,yaml}': ['prettier --write']
};
