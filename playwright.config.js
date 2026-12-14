import { defineConfig } from '@playwright/test';

export default defineConfig({
  webServer: {
    command: 'bunx --bun vite --port 4173 --strictPort',
    port: 4173
  },
  testDir: 'e2e'
});
