import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: './src/frontend',
  build: {
    outDir: '../../dist/public',
    emptyOutDir: true
  },
  server: {
    proxy: {
      '^/api/(?!.*\\.(ts|tsx|js|jsx)$)': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
});
