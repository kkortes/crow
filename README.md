# Crow

Website at https://crow.korte.kim

Built with [Vibe](https://www.npmjs.com/package/@ape-egg/vibe) and styled with [Stylecheat](https://stylecheat.korte.kim/). Code blocks are drawn by [codie](https://www.npmjs.com/package/@ape-egg/codie).

```bash
bun install
bun run dev     # vite with vite-plugin-vibe, serves pages/ straight from source
bun run build   # vibe compile → compiled/ (SPA shell, deployed by Vercel)
bun run test    # playwright
```

The downloadable layout stylesheets (`crow.css`, `crow-class.css`, `crow-element.css`) are served from the site root.
