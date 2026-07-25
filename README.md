# ReachWell Media

A bespoke, animated marketing site for **ReachWell Media** — a scaling agency.
Built to look hand-crafted, not templated: warm near-black + cream + one electric
lime, kinetic typography, and a signature lime square that recurs as the cursor,
list markers, section indices, and live particles in the hero.

![ReachWell Media](preview.png)

## Highlights

- Cinematic preloader that assembles the `rw.` mark, then lifts to reveal the hero
- Live **"reach-network"** canvas that reacts to the pointer
- Smooth momentum scrolling (Lenis) + masked kinetic headline reveals
- Custom square cursor, magnetic buttons, count-up stats, cursor-follow image
  previews, a duotone video showreel, and a full-lime CTA finale
- Fully responsive, keyboard-accessible, and respects `prefers-reduced-motion`

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lenis](https://lenis.darkroom.engineering/) for smooth scroll

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Deploy

This is a static Vite site — deploy anywhere.

**Vercel (recommended, zero-config):** import the repo at
[vercel.com/new](https://vercel.com/new). It auto-detects Vite, runs
`npm run build`, and serves `dist/`.

**Netlify:** build command `npm run build`, publish directory `dist`.

> Content (images, video, copy, metrics) is placeholder and safe to replace.
