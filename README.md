# Molecule Explorer

Playful Bun + React + Three.js learning toy for exploring Oxygen first.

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

- Periodic table preview with Oxygen active.
- Animated Oxygen atom scene built with Three.js.
- Simple/orbital display toggle.
- Middle-school facts and a water reaction animation trigger.
- Tests for element data and core UI state.
- Playwright E2E smoke coverage on desktop and mobile Chrome.

## Browser QA

The E2E suite uses the locally installed `@playwright/test` package and system Google Chrome at:

```text
/Applications/Google Chrome.app/Contents/MacOS/Google Chrome
```

This avoids fetching `@playwright/cli` through `npx` during verification.
