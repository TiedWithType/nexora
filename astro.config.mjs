// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Ustaw docelowy adres, aby og:url i canonical były absolutne.
  // site: 'https://nexora.example',
  build: { inlineStylesheets: 'auto' },
});
