# matese

The portfolio of **Erina Mates**, a Computer Science student in Metro Cebu who builds AI tools, web and mobile apps, and games.

**[Visit the site](https://mateserina.vercel.app)**

[![The home page: the name Erina Mates in script lettering, a short introduction, and a portrait made of small cubes](docs/home.jpg)](https://mateserina.vercel.app)

| The directory | A cut-out on the LK Bakery page |
| --- | --- |
| ![Two rows of tiles for projects and certificates, each with its own cross-stitch icon](docs/directory.jpg) | ![A croissant lifted out of a website screenshot, leaving its outline behind](docs/cutout.jpg) |

## Projects on the site

| Project | What it is | Built with | Links |
| --- | --- | --- | --- |
| [PROVA](https://mateserina.vercel.app/work/prova/) | An ongoing thesis on using AI to recognise mistakes in handwritten linear algebra | Python, Flutter, machine learning | In progress |
| [Goatscape](https://mateserina.vercel.app/work/goatscape/) | An arcade game about a goat climbing a cliff | Java, Swing, JUnit, CheerpJ | [Play](https://goatscape.dcism.org) · [Code](https://github.com/matese0o/Goatscape) |
| [OSmosis](https://mateserina.vercel.app/work/osmosis/) | A simulator showing how an operating system schedules work | React, TypeScript, Vite, Vitest | [Open](https://osmosissss.github.io/CPU-Simulator/) · [Code](https://github.com/OSmosissss/CPU-Simulator) |
| [OffCourse](https://mateserina.vercel.app/work/offcourse/) | A mobile quiz app with instant feedback and a leaderboard | Flutter, Dart, Firebase | [Code](https://github.com/moniecat/OffCourse) |
| [WashTrack](https://mateserina.vercel.app/work/washtrack/) | Orders, payments and pick-ups for a laundry shop | Svelte, Inertia, Laravel, MySQL | Private code |
| [J2E Healthcare](https://mateserina.vercel.app/work/j2e/) | Stock and invoices for a therapy equipment business | PHP, MySQL, JavaScript, CSS | [Code](https://github.com/matese0o/J2E-Healthcare-Trading) |
| [LK Bakery](https://mateserina.vercel.app/work/lk-bakery/) | A bakery website with a menu its staff can update | PHP, MySQL, JavaScript, CSS | [Code](https://github.com/matese0o/LK-Bakery) |

Screenshots of WashTrack, J2E Healthcare, OffCourse and the LK Bakery dashboard use sample data.

## The design

- **Cross-stitch and pixels.** The logo and icons are drawn as stitches in code. Each project and certificate has its own motif.
- **A portrait made of cubes.** It looks at the cursor, blinks and can be dragged all the way around.
- **Movement that follows the scroll.** Sections change on the way down and again on the way back up.
- **Transposition.** On some project pages, one piece lifts out of a screenshot and leaves its outline behind.
- **Calmer when asked.** Visitors who choose reduced motion on their device see the finished page without the movement.

## How it is built

A static site made with [Astro](https://astro.build), TypeScript and plain CSS. There is no UI framework: movement uses CSS scroll-driven animations, the Web Animations API and canvas. [Three.js](https://threejs.org) draws the portrait and loads after the page. Vercel publishes each push to `main`.

### Run it locally

Needs Node.js 22.12 or newer.

```sh
git clone https://github.com/matese0o/portfolio.git
cd portfolio
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
npm run preview  # serves the finished site
```

### Where things are

| To change | Edit |
| --- | --- |
| Projects | `src/data/projects.ts`, with screenshots in `src/assets/work/` |
| Certificates, skills and contact links | `src/data/profile.ts`, with badges in `src/assets/badges/` |
| Home page text | `src/pages/index.astro` |
| CV | `public/Erina-Mates-CV.pdf` |
| Colours and layout | `src/styles/global.css` |
| Logo | `src/components/Logo.astro`, small icon in `public/matese-icon.svg` |
| Cross-stitch motifs | `src/data/motifs.ts` |
| Portrait | `src/scripts/portrait.ts` for the figure, `src/components/Portrait.astro` for turning it, colours in `src/data/portrait.json` |
| Scroll movement | `src/components/Reveal.astro`, `src/components/Thread.astro` |
| Transposition | `src/components/Transpose.astro`, with cut-outs in `src/assets/cut/` |
| Change between pages | `src/components/Curtain.astro` |

## Contact

[LinkedIn](https://www.linkedin.com/in/erina-mates-9566b8208/) · [Credly](https://www.credly.com/users/erina-kyla-mates) · [CV](https://mateserina.vercel.app/Erina-Mates-CV.pdf)
