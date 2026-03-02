const { defineConfig } = require('vitest/config');
const vue2 = require('@vitejs/plugin-vue2').default;
const path = require('path');

module.exports = defineConfig({
  plugins: [vue2()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/unit/**/*.spec.js'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
