# Texecom Dashboard documentation

Static Astro site for https://texecom.danroy.uk. The documentation contains simulator screenshots from texecom-dashboard under the same MIT licence. No connection to a live panel is required.

## Local development

Use Node 22, run `npm ci` and start `npm run dev`. Edit the Markdown files in src/guides. The section and order fields drive navigation and search. Run `npm run check && npm run build && npm test` before publishing. Use `npm run preview` to inspect dist.

The site wears the dashboard's look: Nuxt UI's blue and slate, its radius, the system font, light or dark with the system, Lucide icons and the same favicon. The top of `src/style.css` says where each comes from in texecom-dashboard; change both together.

## Cloudflare Pages

Connect danielroy96/texecom-docs to Pages as texecom-docs with production branch main, repository root, build command `npm run check && npm run build && npm test` and output dist. Set NODE_VERSION to 22. Add texecom.danroy.uk in Custom domains and verify HTTPS and sitemap-index.xml. No alarm credentials belong in this project.

## Source baseline

Check guide changes against the corresponding implementation. The initial reference commits are [dashboard](https://github.com/danielroy96/texecom-dashboard/tree/325a41c2bfd0f9504c25c290c192ea0ef1f3813c), [service](https://github.com/danielroy96/texecom-service/tree/951149105b54575438ea4e280d52a0a3c44948a7) and [bridge](https://github.com/danielroy96/texecom-esp32/tree/119f7a9e030ce7043de9a1c4351d5b716479dc36).
