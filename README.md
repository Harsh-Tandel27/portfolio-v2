# Harsh Tandel — Portfolio (v2, monochrome)

Second version of the portfolio in a monochrome editorial style: italic serif headlines, frosted glass cards, and a portrait with an orbiting ring of 3D panels. Next.js 15 (App Router) + GSAP + Lenis. No UI framework; CSS Modules.

## Run

```bash
npm install
npm run dev      # http://localhost:3001 (v1 uses 3000)
npm run build && npm start
```

## Content

Data files are copied from the v1 portfolio. Edit them here for this version:

| What | Where |
| --- | --- |
| Name, intro, email, socials, portrait, avatar | `src/data/site.ts` |
| Resume PDF (View resume buttons) | `public/Harsh_Tandel_Resume.pdf`, path in `resume` in `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Hackathons (with photos), journey | `src/data/achievements.ts` |
| Orbit panels in the hero | `PANELS` in `src/components/Hero.tsx` |

`PhotoViewer`, `ProjectCover`, `ProjectModal` and `SmoothScroll` are copied from v1 and pick up this theme through the CSS variables in `src/app/globals.css`.
