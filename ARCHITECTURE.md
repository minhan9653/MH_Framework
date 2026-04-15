# ARCHITECTURE

## Goal

Keep a clear separation between reusable framework modules and executable sample consumers.

- Reusable layer: `src/Core`
- Consumer examples: `src/samples`
- Playground host: `src/App.tsx`

## Layer Map

1. Core Layer (`src/Core`)
- `controls`: primitive form/action controls (`Button`, `Input`, `ComboBox`, `Label`)
- `components`: composed UI blocks (`Panel`)
- `layouts`: structural composition (`DashboardLayout`, `PanelRow`)
- `navigation`: navigation primitives (`Sidebar`, `TabBar`)
- `ui`: data-heavy widgets (`DataGrid`)
- `api-core`: network and execution utilities (`httpClient`, `createApiExecutor`, `ApiError`)

2. Sample Layer (`src/samples`)
- `grid-panel-sample`: integrated composition sample using most Core modules
- `page-sample`: lightweight layout + api-core usage sample

3. Playground Layer
- `App.tsx` is a sample switcher and should remain thin.
- It should register sample metadata and render selected sample.

## Runtime Flow

1. `main.tsx` mounts `App`.
2. `App` reads sample registry from `src/samples/index.ts`.
3. Selected sample shell/page composes Core modules.
4. API examples use typed definitions and `createApiExecutor`.

## Public API Contract

- Core public entry: `src/Core/index.ts`
- Consumer code in `samples` should import from `Core` entry.
- Internal Core files can import local siblings.

## Test Strategy (v0.2)

- UI primitive behavior: `Button`
- Composition behavior: `Panel`, `DashboardLayout`, `PanelRow`
- API utility behavior: `httpClient`, `createApiExecutor`

Tests live in `src/__tests__` and run with Vitest + Testing Library.

## Why This Shape (v0.2)

- Keeps repository simple (single package) while enforcing framework boundaries.
- Makes future extraction to package publishing feasible without over-engineering now.
