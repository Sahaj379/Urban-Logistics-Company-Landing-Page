import { defineConfig } from 'vite';

// Automatic JSX runtime via esbuild: no extra plugin dependency needed.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
});
