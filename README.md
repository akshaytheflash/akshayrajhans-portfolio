# Akshay Rajhans — Portfolio

An interactive portfolio built as one continuous, art-directed experience: a WebGL liquid cursor reveal in the hero, a scroll-driven 3D prism of projects, a draggable cylinder of technologies, a physics "momentum field", a particle monogram, and a swarm of AI agents assembling an interface in real time.

## Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Tailwind CSS v4**
- **Three.js** for the physics scene (raw WebGL for the hero shader — a fullscreen quad doesn't need a scene graph)
- **GSAP + ScrollTrigger** for scroll-driven transforms (transform/opacity only)
- **Canvas 2D** for the particle emblem, hyperspace tunnel, and agentic build

## Interactions

| Concept | Where |
| --- | --- |
| Liquid cursor reveal (WebGL shader) | Hero — pointer ripples reveal an amber glyph layer |
| 3D page flythrough | Every major section tilts in via GSAP scrub |
| Object click momentum | Playground P2 — drag/throw spheres, click for shockwaves |
| Particle disintegration | Playground P1 — 2.5K particles form the monogram and scatter |
| Genie scroll | Contact section compresses/expands through the viewport |
| 3D product flip | Projects — a five-face prism rotated by scroll |
| Hyperspace tunnel | Canvas starfield between sections, reacts to scroll velocity |
| Clip-path reveal | Hero title on load |
| Cylinder carousel | Skills — drag, touch, or scroll to spin 38 technologies |
| Agentic build | Playground P3 — 24 agents assemble a wireframe UI |

All motion respects `prefers-reduced-motion`, heavy scenes pause when offscreen, particle counts adapt to device capability, and every WebGL piece degrades to a static CSS fallback.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

```bash
npx vercel
```

Or push the repository to GitHub and import it at [vercel.com/new](https://vercel.com/new) — no environment variables or extra configuration required.

## Content

All content lives in `lib/data.ts` — projects, skills, timeline, research interests, and contact details are sourced from the live portfolio and resume. Update that one file to change what the site says.
