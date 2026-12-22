# matese: Erina Mates’ portfolio

My portfolio site, built with [Astro](https://astro.build) and hosted on Vercel.

## Run it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
```

## Where things are

| To change | Edit |
| --- | --- |
| Projects | `src/data/projects.ts` |
| Certificates, skills, contact links | `src/data/profile.ts` |
| Logo | `src/components/Logo.astro`, small icon in `public/matese-icon.svg` |
| Cross-stitch patterns | `src/data/motifs.ts` |
| Stitched portrait | `src/components/Portrait.astro` |
| Change between pages | `src/components/Curtain.astro` |
| Scroll transitions | `src/components/Reveal.astro`, `src/components/Thread.astro` |
| Home page text | `src/pages/index.astro` |
| Colours and layout | `src/styles/global.css` |
| Project screenshots | `src/assets/work/` |
| Certificate badges | `src/assets/badges/` |
| CV | `public/Erina-Mates-CV.pdf` |

Screenshots of WashTrack, J2E Healthcare and OffCourse use sample data.
