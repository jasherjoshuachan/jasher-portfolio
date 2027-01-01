# Jasher Chan — Portfolio

Source for [jasherchan.truehubsolutions.com](https://jasherchan.truehubsolutions.com) — the personal site of a Director of AI who builds agents and automation.

## Stack

- **Framework:** [Next.js 16.2.7](https://nextjs.org) (App Router, static export)
- **UI:** React 19, TypeScript, Tailwind CSS v4, Lucide icons
- **Hosting:** Cloudflare Pages (static)
- **OG image generation:** Sharp (Node script — see [scripts/generate-og.js](scripts/generate-og.js))
- **Booking:** [Cal.com](https://cal.com/truehubsolutions/career-chat)

## Local development

```bash
npm install
cp .env.local.example .env.local   # optional: Google Tag Manager ID
npm run dev                         # http://localhost:3000
```

## Build & deploy

```bash
npm run build                       # produces ./out (static export)
```

Every push to `main` deploys itself: `.github/workflows/deploy.yml` builds and runs
`wrangler pages deploy` in the `Production` environment, so GitHub records which commit is live.
So merging a PR to `main` puts it live. It needs, in the repo's Production environment:

- secret `CLOUDFLARE_API_TOKEN` (a token that can only edit Cloudflare Pages)
- secret `CLOUDFLARE_ACCOUNT_ID`

To deploy by hand (rare), with the same token in your shell:

```bash
npx wrangler@4 pages deploy out --project-name=jasher-portfolio --branch=main
```

## Project structure

```
jasher-portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml          # typecheck, build, a11y tests on PRs
│       └── deploy.yml      # deploys to Cloudflare Pages on push to main
├── public/                 # static assets (favicon, OG image, CV PDF, ATS docx)
├── scripts/
│   ├── fonts/              # bundled fonts for OG generation
│   └── generate-og.js      # regenerates og-image.png (1200×630)
└── src/
    ├── app/                # Next.js App Router (layout.tsx, page.tsx, sitemap, robots, JSON-LD)
    ├── components/         # Rail (contact panel) and Dashboard (the one screen)
    └── lib/                # data.ts: all page copy
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production static export → `./out` |
| `npm run start` | Doesn't work here: `next start` refuses to run with `output: "export"`. Serve `./out` instead, e.g. `python3 -m http.server 3000 -d out` |
| `npm run lint` | ESLint via [eslint-config-next](https://www.npmjs.com/package/eslint-config-next) |
| `npm run typecheck` | `tsc --noEmit` — verifies the build will type-check |
| `npm run generate:og` | Regenerate `public/og-image.png` from React markup |
| `npm run test:a11y` | Playwright + axe scan of the home page: closed at 1440 px wide, and with each proof row open at 390 px and 1440 px (`tests/a11y.spec.ts`). Outside CI it uses whatever is already serving on port 3417 (the test port, kept off 3000 so a dev server or port forward there is never tested by mistake); otherwise it builds the site itself (no `.env.local` needed) and serves `./out` there. Needs `python3` and a one-time `npx playwright install chromium` |
| `npm run test:visual` | Compares a full-page screenshot against the approved baseline (`tests/visual.spec.ts`). Skipped unless `VISUAL_BASELINE_APPROVAL_ID` is set. No baseline exists yet, so run `test:visual:approve` first |
| `npm run test:visual:approve` | Same spec with `--update-snapshots`: overwrites the baseline. Needs `VISUAL_BASELINE_APPROVAL_ID` set, otherwise the spec skips and writes nothing. Run it only after Jasher approves the new look |

Environment variables for the Playwright scripts:

- `PLAYWRIGHT_BASE_URL`: test an already-running site instead of building and serving `./out`.
- `PLAYWRIGHT_CHANNEL`: use an installed browser channel (e.g. `chrome`) instead of the Playwright Chromium.
- `VISUAL_BASELINE_APPROVAL_ID`: any non-empty value; turns on the visual spec.

## Tests

Tests use Playwright. One-time setup before running any of them:

```bash
npx playwright install chromium
```

Each `test:*` script:

| Command | What it does |
|---|---|
| `npm run test:a11y` | Axe accessibility scan of the home page: closed at 1440 px wide, and with each proof row open at 390 px and 1440 px (`tests/a11y.spec.ts`) |
| `npm run test:robots` | Checks `/robots.txt` allows crawlers and points to the sitemap (`tests/robots.spec.ts`) |
| `npm run test:visual` | Compares a full-page screenshot against the approved baseline (`tests/visual.spec.ts`) |
| `npm run test:visual:approve` | Same spec with `--update-snapshots`, writing a new baseline |

The visual test is **skipped unless `VISUAL_BASELINE_APPROVAL_ID` is set** — see the Scripts table above for details.

## OG image regeneration

Run `npm run generate:og` after changing the headshot, headline, or palette. After redeploy, **force LinkedIn to re-cache** by inspecting the URL at [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/inspect/) — otherwise previews will stay stale for 24–48 hours.

## CI

GitHub Actions runs `typecheck`, `build` and `test:a11y` on pushes and pull requests to `main`. The visual check is not in CI. See [.github/workflows/ci.yml](.github/workflows/ci.yml).

**Known issue:** `npm run lint` currently fails to load the eslint config — a circular-reference error between `@eslint/eslintrc` 9 and `eslint-config-next` 16's `FlatCompat` shim. Lint is therefore disabled in CI, pending an upstream fix or a config rewrite that drops `FlatCompat` in favour of native flat config.

## Notes

- This is a static site — no server-side rendering, no API routes. The resume buttons are plain downloads from `public/`.
- Fonts (Space Grotesk for headings, DM Sans for body) are self-hosted via `next/font` to avoid external font loads.
- The CV PDF in [public/jasher-cv.pdf](public/jasher-cv.pdf) is generated separately via the visual-CV pipeline (Playwright HTML → PDF) — not built here.

## License

All rights reserved. The source is published for transparency and reference, not for reuse. If you'd like to use any of it, [get in touch](mailto:jasherjoshuachan@gmail.com).
