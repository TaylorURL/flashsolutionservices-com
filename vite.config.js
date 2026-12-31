import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    // Every page carries the one stylesheet, and scripts/BuildPagesService.mjs reads which scripts a page needs.
    cssCodeSplit: false,
    manifest: true,
    target: ['chrome107', 'edge107', 'firefox104', 'safari16'],
  },
  ssr: {
    // Ships untranspiled source, which Node cannot load as an external package.
    noExternal: ['@taylorurl/split-rail'],
  },
});
