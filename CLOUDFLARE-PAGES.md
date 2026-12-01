# Cloudflare (static Astro)

This repo builds a **static** site to `dist/`. Use **Cloudflare Pages**, not Workers + `wrangler deploy`.

## Recommended (Git → Pages)

| Setting | Value |
|--------|--------|
| Framework preset | Astro (or None) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Deploy command** | *(leave empty)* |
| **Node.js version** | `22.23.4` (from `.nvmrc`) |

Pages uploads `dist/` after a successful build. An extra **Deploy command** of `npx wrangler deploy` makes Wrangler treat the project as a Worker, runs `astro add cloudflare`, and fails the pipeline.

## If you must have a deploy command

Use Pages deploy only:

```bash
npm run deploy:pages
```

Do **not** use `npx wrangler deploy` for this static site.