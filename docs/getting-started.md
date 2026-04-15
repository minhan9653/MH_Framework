# Getting Started

## Prerequisites

- Node.js 18+
- npm 9+

## Install

```bash
npm install
```

## Run Playground

```bash
npm run dev
```

Then open the URL shown by Vite (default `http://localhost:5173`).

## Verify Build Quality

```bash
npm run build
npm run typecheck
npm run test
```

Optional:

```bash
npm run test:coverage
```

## How To Read This Repo

1. Start with `README.md` for project intent.
2. Read `ARCHITECTURE.md` for layer responsibilities.
3. Read `Architecture Rule.md` for hard constraints.
4. Explore `src/Core` public API from `src/Core/index.ts`.
5. Explore `src/samples` for real consumption patterns.

## Add a New Sample

1. Create `src/samples/<sample-name>/`.
2. Build sample page/shell by importing from `Core`.
3. Export sample from local `index.ts`.
4. Register sample in `src/samples/index.ts`.
5. Run `npm run test` and `npm run typecheck`.
