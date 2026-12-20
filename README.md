# Texecom Dashboard documentation

Static Astro site for https://texecom.danroy.uk. The documentation contains simulator screenshots from texecom-dashboard under the same MIT licence. No connection to a live panel is required.

## Local development

Use Node 22, run `npm ci` and start `npm run dev`. Edit the Markdown files in src/guides. The section and order fields drive navigation and search. Run `npm run check && npm run build && npm test` before publishing. Use `npm run preview` to inspect dist.

The site wears the dashboard's look: Nuxt UI's blue and slate, its radius, Inter and JetBrains Mono (bundled from npm, never fetched from a font service), light or dark with the system, Lucide icons and the same favicon. The top of `src/style.css` says where each comes from in texecom-dashboard; change both together.

## Cloudflare Pages

Connect danielroy96/texecom-docs to Pages as texecom-docs with production branch main, repository root, build command `npm run check && npm run build && npm test` and output dist. Set NODE_VERSION to 22. Add texecom.danroy.uk in Custom domains and verify HTTPS and sitemap-index.xml. No alarm credentials belong in this project.

## Source baseline

Check guide changes against the code they describe: labels against the dashboard, settings and errors against the service, wiring against the bridge. The guides were last checked against [dashboard](https://github.com/danielroy96/texecom-dashboard/tree/7215a75ebbec0ce6ca13a820fb4fa0f496cf5ba2), [service](https://github.com/danielroy96/texecom-service/tree/c585635785cd9a531e091d77e793233d4d830f59) and [bridge](https://github.com/danielroy96/texecom-esp32/tree/119f7a9e030ce7043de9a1c4351d5b716479dc36).

The screenshots are of the dashboard's dark theme at 1600 × 1000, running against texecom-service's simulated panel. Retake all four together when the app's look or words change.
