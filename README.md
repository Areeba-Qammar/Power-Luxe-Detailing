# PowerLuxe Detailing, demo marketing site

Mobile-first marketing website for PowerLuxe Detailing (Phoenix and Glendale, AZ).
Next.js 14 App Router, React 18, JavaScript, Tailwind CSS, Framer Motion, self-hosted fonts (Sora + Inter via @fontsource). Demo build, no backend: the booking form opens a prefilled text or email, nothing is stored.

## Edit everything in one file

All business content lives in `config/site.js`:

- name, phone, email (email is currently a placeholder, swap it on one line)
- prices, packages, add-ons
- service areas, hours, reviews, social links
- every photo used on the page, including the before/after and rub-to-clean pairs
- `SITE_URL`, which drives metadata, canonical, OpenGraph, sitemap, and robots

Brand colors live in `tailwind.config.js` (ink, surface, accent, cream, muted).

## Deploy

1. Double-click `DEPLOY.bat` (Vercel CLI must be logged in, which it is on this PC).
2. It clears any stale `node_modules` and `.next`, then runs `npx vercel --prod --yes`.
3. Copy the production URL it prints into `SITE_URL` in `config/site.js` and run `DEPLOY.bat` again so all SEO tags point at the live domain.

Note: this folder should live on a plain local path. If you move it into OneDrive, Dropbox, or iCloud, their sync can truncate files mid-write and break builds.

## Run locally (optional)

```
npm install
npm run dev
```

## Swapping in real before/after photos

The "before" images (`public/images/*-before.webp`) are simulated from your real photos for the demo. When you shoot real befores, export them as WebP with the same filenames, or add new files and update the paths in `config/site.js` under `beforeAfter` and `rubToClean`.

## Content notes

- Reviews are realistic placeholders and are labeled as demo reviews on the page, with a link to the real Google listing.
- Instagram and Facebook links are placeholders, the Google Maps link is real.
- The rub-to-clean canvas caps devicePixelRatio at 2, skips sparkles under reduced motion, and never re-renders React per frame.
