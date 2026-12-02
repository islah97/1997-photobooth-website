# The 1997 Photobooth

Bilingual landing page (Bahasa Melayu at `/ms`, English at `/en`) built with Next.js,
Tailwind CSS, Framer Motion and Lucide icons.

## Run it

```bash
npm run dev
```

Then open http://localhost:3000.

## Booking system connection

Packages, prices, the extra hour price, the WhatsApp number and the logo come from the
booking system's admin (Products & Packages, and Settings). Changes appear after about a
minute. The first active package in each category (2R, Polaroid, 4R) is shown.

It needs these two settings in `.env.local`, and in the host's environment variables:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Use the publishable (public) key only, never a secret or `service_role` key. Without
these settings the site shows the saved values in `src/config/site.ts`.

## Editing from the admin ("Laman Web" tab)

All page wording, the FAQ, testimonials, service area, Instagram link, gallery photos
and photo strip designs can be edited in the booking admin. After adding or removing
wording in `src/content`, update the admin's list in `src/websiteFields.js` as well. One-time setup: run
`supabase/website-content.sql` (in the booking system's folder) in the Supabase SQL
Editor, then publish the updated booking system. Anything left empty there uses the
files below, and anything saved there takes priority over them.

## Edit it

| What | Where |
| --- | --- |
| WhatsApp number, booking link, Instagram, service area, prices, popular package, photo paths, domain | `src/config/site.ts` |
| Bahasa Melayu wording | `src/content/ms.ts` |
| English wording | `src/content/en.ts` |
| Colours and visual effects | `src/app/globals.css` |
| Photos and logo (`logo.png`) | `public/images/` |
| Link preview picture when the booking system has no logo (1200 × 630 PNG) | `public/images/share.png` |

The two wording files must keep the same structure. `npm test` checks this.

## Before launch

- [ ] Set your Instagram link and live domain in `src/config/site.ts`.
- [ ] Add the two booking system settings to your host.
- [ ] Replace the sample testimonials with real ones you have permission to publish.
- [ ] Check every FAQ answer (setup time, space, power, travel charges, deposit).
- [ ] Check that you can deliver each claim in the highlights bar, feature cards and booking steps.
- [ ] Replace the stock photos (from Unsplash) with your own work.
- [ ] Then set `showSampleNotices` to `false`.

## Check and build

```bash
npm test
npm run lint
npm run build
```
