import { defineConfig } from 'vite';

export default defineConfig({
  // Project root directory
  root: './',
  // Base public path for assets
  base: '/',
  // Build-specific configuration
  build: {
    // Output directory for the production build
    outDir: 'dist',
    // Whether to generate source maps for debugging
    sourcemap: true,
    // Empty the output directory before building
    emptyOutDir: true,
  },
  // Server-specific configuration
  server: {
    // Start dev server on port 3000
    port: 3000,
    // Auto-open browser
    open: true,
  },
});
