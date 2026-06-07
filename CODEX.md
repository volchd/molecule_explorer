# Codex Repository Guide

## Project Snapshot

Molecule Explorer is a Bun + Vite + React + Three.js learning app. The main experience lets users select supported elements, inspect an animated atom, switch between simple shell and orbital cloud views, and trigger a small water reaction animation for Oxygen.

## Common Commands

```bash
bun install
bun run dev
bun run test
bun run build
bun run e2e
```

The dev server binds to `127.0.0.1`. E2E tests target `http://127.0.0.1:5173` and reuse an existing server when one is already running.

## Source Map

- `src/App.tsx`: top-level state for selected element, view mode, and reaction trigger.
- `src/main.tsx`: React entry point.
- `src/styles.css`: global layout, responsive behavior, controls, legend, and panel styling.
- `src/data/elements.ts`: element definitions, shell counts, facts, accents, and reaction metadata.
- `src/components/PeriodicTableHeader.tsx`: selectable and disabled periodic table tiles.
- `src/components/AtomViewport.tsx`: React wrapper around the Three.js atom scene, legend, and atom counts.
- `src/components/LearningPanel.tsx`: selected element facts, mode controls, and reaction controls.
- `src/three/AtomScene.ts`: Three.js scene lifecycle, camera, lights, resize handling, mode switching, animation loop, and disposal.
- `src/three/atomModel.ts`: atom scene graph construction for nucleus particles, shell paths, electrons, and orbital cloud.
- `src/three/atomGeometry.ts`: reusable atom sizing, seeded noise, and nucleus position math.
- `src/three/reactions/waterReaction.ts`: Oxygen water reaction scene objects and animation.
- `src/three/atomMaterials.ts`: shared Three.js material factory, exported material type, and atom color constants.
- `src/test/setup.ts`: Vitest DOM matcher setup.
- `e2e/oxygen.spec.ts`: Playwright smoke coverage for desktop and mobile.

## Tests

- `src/App.test.tsx`: React behavior and accessibility-oriented UI assertions.
- `src/data/elements.test.ts`: element data invariants.
- `src/three/atomMaterials.test.ts`: material/color regression coverage.
- `bun run test`: Vitest unit/integration suite in jsdom.
- `bun run build`: TypeScript plus production Vite build.
- `bun run e2e`: Playwright coverage using system Chrome configured in `playwright.config.ts`.

## Editing Notes

- Keep atom data changes in `src/data/elements.ts`; UI should consume `ElementModel` rather than duplicating element facts or counts.
- Keep Three.js lifecycle/orchestration changes in `src/three/AtomScene.ts`.
- Keep atom construction changes in `src/three/atomModel.ts`, geometry/math changes in `src/three/atomGeometry.ts`, reaction-specific changes under `src/three/reactions/`, and material/color changes in `src/three/atomMaterials.ts`.
- The React test environment skips real WebGL rendering in `AtomViewport`, so scene rendering changes usually need either focused material tests or browser/E2E verification.
- Use existing CSS classes in `src/styles.css` before adding new layout abstractions.
- Do not edit generated output in `dist/` for source changes; rebuild it with `bun run build` when needed.
- Avoid broad refactors unless the change spans the relevant ownership boundary already described above.

## Verification Pointers

For visual or Three.js work, run `bun run test` and `bun run build`, then inspect the app in a browser. If Playwright browser binaries are unavailable, the configured E2E suite can use the system Chrome path in `playwright.config.ts`.

For data-only changes, run `bun run test`; add or update `src/data/elements.test.ts` when adding supported elements or changing shell/reaction invariants.
