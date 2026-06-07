# Molecule Explorer

Playful Bun + React + Three.js learning toy for exploring atoms across the periodic table.

## Run

```bash
bun install
bun run dev
```

Open `http://127.0.0.1:5173/`.

## Verify

```bash
bun run test
bun run build
bun run e2e
```

## Current Slice

- Full periodic table with Oxygen selected by default.
- Animated atom scene built with Three.js.
- Simple/orbital display toggle.
- Middle-school facts and a water reaction animation trigger.
- Tests for element data and core UI state.
- Playwright E2E smoke coverage on desktop and mobile Chrome.

## Architecture

- `src/App.tsx` owns selected element state, atom view mode, and reaction trigger state.
- `src/data/elements.ts` derives `ElementModel` records from periodic table definitions, facts, accents, and reaction metadata.
- `src/components/` contains React UI for the periodic table, atom viewport, and learning panel.
- `src/three/AtomScene.ts` coordinates the Three.js renderer, camera, lights, resize handling, animation loop, mode switching, and disposal.
- `src/three/atomModel.ts` builds the atom scene graph: nucleus particles, shell paths, electrons, and orbital cloud.
- `src/three/atomGeometry.ts` contains reusable atom sizing, seeded noise, and nucleus position math.
- `src/three/reactions/waterReaction.ts` builds and animates the Oxygen water reaction.
- `src/three/atomMaterials.ts` defines shared Three.js materials and atom color constants.

## Browser QA

The E2E suite uses the locally installed `@playwright/test` package and system Google Chrome at:

```text
/Applications/Google Chrome.app/Contents/MacOS/Google Chrome
```

This avoids fetching `@playwright/cli` through `npx` during verification.
