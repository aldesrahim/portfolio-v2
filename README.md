# aldes.dev

My personal site. One page, built with Astro.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # types
npm run build     # output in dist/
```

| What | File |
| --- | --- |
| All text on the page | `src/pages/index.astro` |
| Title, link preview, menu | `src/layouts/Page.astro` |
| Colours and layout | `src/styles/global.css` |
| Redirects from old project addresses | `astro.config.ts` |

Publishing a GitHub release puts the site live (`.github/workflows/deploy.yml`).
