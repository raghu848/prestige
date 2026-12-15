# Cinematic scroll redesign (all public pages)

**Goal:** a film-like, scroll-driven site based on the reference pin (pinterest 632333603924447767).

**Approach chosen:** layered images + scroll animation (framer-motion, lenis). Rejected: fully modelled 3D city (no models, slow on phones); pre-rendered video (no footage).

**Look:** ink navy, warm ivory, champagne gold; Cormorant Garamond headlines, Manrope text.

**Backup of pre-redesign files:** `git show refs/backup/pre-redesign` (restore one file: `git restore --source=refs/backup/pre-redesign -- <path>`).

## Tasks
1. Theme: remap `slate`/`amber` palettes and all font families in `tailwind.config.js`, `app/layout.tsx`, `app/globals.css`.
2. Motion kit in `components/cinematic/`: `SmoothScroll`, `SplitText`, `TiltCard`, `Clouds`, `PageHero`.
3. Home: `CinematicHero` (day to night, camera push), `StorySection`, `CategoryCards`, construction stages, then existing featured/map/testimonials/why sections.
4. Other public pages (projects, project detail, properties, property detail, services, about, blog, contact, privacy, 404): shared `PageHero`.
5. Verify: `npm run type-check`, every route returns 200, screenshots on desktop and mobile.

## Constraints
- No new dependencies. No commits unless asked.
- Honour `prefers-reduced-motion`.
- Agent dashboard stays functionally unchanged.
