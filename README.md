# prismrunning.com

> **Not published yet (shelved 2026-10-09).** Built and ready, kept private
> until marketing starts. Don't push until then: pushing deploys it. The
> step-by-step launch checklist is in the app repo at `docs/plans/website.md`.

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
| Add, change or remove a feature | `src/content/features/*.md` (one file each; `status: live`, `beta` or `soon`) |
| Swap the waitlist for TestFlight or the App Store | `cta` and its URL in `src/site.config.ts` |
| Turn on the waitlist form | `waitlistLive: true` in `src/site.config.ts` (after the Supabase migration is applied) |
| Update the privacy policy | `src/content/legal/privacy.md` (bump `effective`) |
| Support FAQ | `src/pages/support.astro` |
| How predictions work | `src/pages/science.astro` (mirrors the app's model code) |
| New app screenshots | in the app repo: `./scripts/build.sh && ./scripts/site-screenshots.sh` |

On App Store launch day, also replace the drawn badge in
`src/components/CallToAction.astro` with Apple's official badge artwork.

`/confirmed` is where sign-up confirmation emails land, and `/` forwards
Supabase auth links there. Keep both scripts when editing those pages.
