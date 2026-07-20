# Portfolio — Jordan Cole (placeholder)

Next.js 16 + Tailwind v4 + Framer Motion portfolio, built to match your reference layout with an original duotone (coral/indigo) design system instead of copyrighted logos.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Customize

Almost everything (name, email, projects, stats, skills, services) lives in one file:

```
src/lib/site-config.ts
```

Edit that file first — the whole site updates automatically.

## Structure

```
src/
  app/
    layout.tsx      # fonts (Fraunces, Inter, JetBrains Mono) + metadata
    page.tsx         # assembles all sections
    globals.css       # design tokens, marquee/orb animations
  components/
    Nav.tsx
    Hero.tsx
    Marquee.tsx       # reusable auto-scrolling ticker (clients + skills)
    Work.tsx          # horizontal auto-scroll project carousel
    About.tsx         # bio + stats
    Statement.tsx      # "Think — Design — Ship." banner
    ProjectsGrid.tsx   # grid with gradient hover reveal
    Services.tsx       # services list + contact card
    Footer.tsx
  lib/
    site-config.ts     # <-- edit this for your content
```

## Notes

- Client/brand logos are generic wordmark placeholders (not real trademarks) — swap in your own logos as images inside `Marquee.tsx` if you want.
- Deploy anywhere Next.js runs: Vercel, Netlify, or `npm run build && npm run start`.
