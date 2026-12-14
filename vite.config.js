import { existsSync } from 'fs';

import { defineConfig } from 'vite';
import vibe from '@ape-egg/vite-plugin-vibe';

// Dev serves the pages tree straight from source; `vibe compile` turns the same tree into the SPA shell
export default defineConfig({
  server: { allowedHosts: ['.localhost'] },
  optimizeDeps: { exclude: ['@ape-egg/vibe'] },
  plugins: [
    vibe(),
    {
      name: 'crow-pages',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const page = req.url.split('?')[0].slice(1) || 'index';
          if (existsSync(`pages/${page}.html`)) req.url = `/pages/${page}.html`;
          next();
        });
      }
    }
  ]
});
