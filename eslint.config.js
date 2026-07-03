module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  extends: ['eslint:recommended'],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  rules: {
    'no-unused-vars': ['warn', { args: 'after-used', ignoreRestSiblings: true }],
    'no-console': 'off',
    'eqeqeq': ['error', 'always'],
    'curly': ['error', 'all'],
  },
};
