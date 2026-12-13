# prismrunning.com

> **Live since 2026-12-13.** Every push to `main` deploys. The old minimal
> site is retired (its `minimal-site` branch is kept for history only).

The PRISM website: an [Astro](https://astro.build) static site, deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```sh
npm install        # once
npm run dev        # http://localhost:4321, live-reloads as you edit
npm run build      # what the deploy runs; output in dist/
npm run images     # regenerate favicon + share image after the icon/screens change
```

## Changing the site as the app changes

| To… | Edit |
|---|---|
| Coach features on /coaches | `src/content/features/*.md` (one file each; `status: live`, `beta` or `soon`) |
| Home page sections and copy | `src/pages/index.astro`; beta steps `src/components/JoinBeta.astro`; beta FAQ `src/components/BetaFAQ.astro` |
| Beta link, minimum iOS, beta full/paused | `testFlightUrl`, `minimumIOS`, `betaOpen` in `src/site.config.ts` |
| Switch to the App Store on launch day | `cta: 'appstore'`, `appStoreUrl`, `appStoreId` in `src/site.config.ts` |
| Update the privacy policy | `src/content/legal/privacy.md` (copy of the app repo's `docs/privacy.html`; bump `effective`) |
| Support FAQ | `src/pages/support.astro` |
| How predictions work | `src/pages/science.astro` (mirrors the app's model code) |
| New app screenshots | in the app repo: `./scripts/build.sh && ./scripts/site-screenshots.sh` (use a freshly erased simulator, or the seeded races are stale) |

If the TestFlight link changes, regenerate the QR code (macOS, no dependencies):
`swift scripts/qr.swift "<new link>" > src/assets/beta-qr.svg`.

`public/prism-logo-300.png` is the Garmin developer portal's branding image:
keep that URL working.

On App Store launch day, also replace the drawn badge in
`src/components/CallToAction.astro` with Apple's official badge artwork.

`/confirmed` is where sign-up confirmation emails land, and `/` forwards
Supabase auth links there. Keep both scripts when editing those pages.
