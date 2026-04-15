# MH Framework (v0.2)

MH Framework is a React + TypeScript + Vite repository organized as a small framework-style codebase.

- `Core`: reusable UI and API foundation modules.
- `samples`: runnable examples that consume only the public Core API.
- `App.tsx`: playground shell that switches between samples.

This repository is not a package publishing monorepo yet. It is a practical v0.2 baseline that can grow into one.

## What Problem This Repository Solves

Many internal UI projects start as one-off apps and become hard to reuse. This repo separates:

1. reusable framework primitives (`src/Core`)
2. concrete usage examples (`src/samples`)

This keeps implementation reusable while still providing executable reference flows.

## Core vs Samples

- Core (`src/Core`): no project-specific business domain. It exports controls, layouts, navigation, ui, and api-core utilities.
- Samples (`src/samples`): composition examples that show how to consume Core from a consumer perspective.

## Current Folder Structure

```text
MH_Framework/
  docs/
    api-core.md
    components.md
    getting-started.md
    roadmap.md
  src/
    Core/
      api-core/
      components/
      controls/
      layouts/
      navigation/
      ui/
      index.ts
    samples/
      grid-panel-sample/
      page-sample/
      index.ts
    __tests__/
    App.tsx
    main.tsx
    test-setup.ts
  ARCHITECTURE.md
  Architecture Rule.md
  package.json
  tsconfig.json
  vite.config.ts
  vitest.config.ts
```

## Core Public API

Use the top-level Core entry only:

```ts
import {
  Button,
  Input,
  Panel,
  DashboardLayout,
  PanelRow,
  Sidebar,
  TabBar,
  DataGrid,
  httpClient,
  createApiExecutor,
  ApiError,
} from 'Core';
```

Avoid direct internal imports such as `Core/controls/Button` from consumer code.

## Local Setup

```bash
npm install
```

## Run Playground

```bash
npm run dev
```

Open the Vite URL shown in terminal (default: `http://localhost:5173`).

## Build / Typecheck / Test

```bash
npm run build
npm run typecheck
npm run test
```

Optional coverage:

```bash
npm run test:coverage
```

## Sample Overview

1. `grid-panel-sample`
- Demonstrates `Sidebar`, `TabBar`, `Panel`, `PanelRow`, `Input`, `ComboBox`, `DataGrid`.
- Demonstrates typed `createApiExecutor` usage for sample API definitions.

2. `page-sample`
- Demonstrates page composition with `DashboardLayout` + `PanelRow` + `Panel`.
- Demonstrates basic `api-core` error handling pattern.

## Documents

- [Architecture](./ARCHITECTURE.md)
- [Architecture Rule](./Architecture%20Rule.md)
- [Getting Started](./docs/getting-started.md)
- [Components](./docs/components.md)
- [API Core](./docs/api-core.md)
- [Roadmap](./docs/roadmap.md)
