import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [
    preact({
      // HTML generowany przy buildzie; na kliencie Preact tylko hydratuje.
      prerender: { enabled: true, renderTarget: '#app', previewMiddlewareEnabled: true },
    }),
  ],
  css: { modules: { localsConvention: 'camelCaseOnly' } },
});
