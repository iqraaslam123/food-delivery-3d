module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: 'detect' } },
  plugins: ['react-refresh'],
  ignorePatterns: ['dist', 'node_modules'],
  rules: {
    'react/prop-types': 'off',
    'react-refresh/only-export-components': 'off',
    'no-unused-vars': ['warn', { varsIgnorePattern: '^[A-Z_]' }],
  },
  overrides: [
    {
      // react-three-fiber uses lowercase Three.js element props that ESLint
      // does not recognize as DOM attributes.
      files: ['src/three/**/*.jsx'],
      rules: { 'react/no-unknown-property': 'off' },
    },
  ],
};
