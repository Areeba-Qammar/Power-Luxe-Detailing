# PowerLuxe Detailing - Demo Marketing Site

Mobile-first marketing website for PowerLuxe Detailing serving Phoenix and Glendale, AZ. 

Built with Next.js 14 (App Router), React 18, JavaScript, Tailwind CSS, Framer Motion, and self-hosted fonts (Sora and Inter via `@fontsource`). This is a frontend-only demo build with no backend. The booking form triggers prefilled text messages or emails directly, so no data is stored.

## Configuration & Content

All business content is managed from `config/site.js`:

* Business details: name, phone, email
* Pricing, packages, and add-ons
* Service areas, operating hours, reviews, and social links
* Image paths for gallery items, before/after pairs, and rub-to-clean components
* `SITE_URL` for SEO metadata, canonical links, OpenGraph, sitemap, and robots configuration

Brand color tokens (ink, surface, accent, cream, muted) are defined in `tailwind.config.js`.

## Deploy

1. Run `DEPLOY.bat` (requires active Vercel CLI login).
   * Clears stale `node_modules` and `.next` directories.
   * Runs `npx vercel --prod --yes`.
2. Copy the production URL output and update `SITE_URL` in `config/site.js`.
3. Run `DEPLOY.bat` once more so all generated SEO tags point to the live domain.

*Note: Keep this project on a local file path. Cloud storage sync (OneDrive, Dropbox, iCloud) can interrupt file writes and corrupt builds.*

## Local Development

```bash
npm install
npm run dev
```
## Media & Assets
The current "before" images (public/images/*-before.webp) are placeholders generated for demo purposes.

## To update images:

Export original photos in WebP format using the existing filenames.
Or add new files and update the corresponding array paths in config/site.js under beforeAfter and rubToClean.

## Project Notes
* Reviews are realistic placeholders marked as demo content on page, linking out to the real Google listing.
* Instagram and Facebook links are placeholders; the Google Maps link points to a live location.
* The rub-to-clean canvas optimizes performance by capping devicePixelRatio at 2, disabling sparkles when reduced motion is detected, and avoiding unnecessary React re-renders per frame.
