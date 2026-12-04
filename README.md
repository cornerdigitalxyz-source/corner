# Corner Digital

Static marketing site for Daryl Lawrie, Corner Digital. UK English. Edinburgh only.

## Build

```bash
npm install
npm run build
npm start
```

`npm start` builds `dist/` and serves it at http://127.0.0.1:4321 with the same security headers as `dist/_headers`.

Netlify runs `npm run build` and publishes `dist/`. See `netlify.toml`. Do not deploy to production or change the live domain from this repo unless Daryl asks.

## What to confirm

Tier names, tier prices and any pricing line marked “To confirm” live in `src/render.mjs` (`pricing`). The only confirmed figures are the £250 to £1,000 range, with online bookings and 3D imaging at the top end.

The privacy notice sets enquiry retention at 24 months. Change that sentence in `src/render.mjs` if it should be different.

The Google Business Profile URL is still a TODO comment in the homepage JSON-LD. Do not guess it.

## Case-study images

`scripts/capture-case-study.mjs` retakes the Decorator Edinburgh screenshots and bakes the redaction into the files under `public/img/work/`. It needs Chrome. Do not commit unredacted frames.
