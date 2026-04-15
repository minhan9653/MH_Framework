# Architecture Rule

This document defines usage rules. `ARCHITECTURE.md` explains structure; this file defines constraints.

## 1. Dependency Rules

1. Core must not import from samples.
- Allowed: `src/Core/** -> src/Core/**`
- Forbidden: `src/Core/** -> src/samples/**`

2. Samples consume Core through public entry.
- Preferred: `import { Panel, DataGrid } from 'Core'`
- Avoid: `import Panel from 'Core/components/Panel'`

3. App layer consumes sample registry only.
- `App.tsx` should switch sample components and avoid sample-internal business logic.

## 2. Responsibility Rules

1. `controls` are primitive and stateless where possible.
2. `components` compose controls and slots.
3. `layouts` provide page/panel structure only.
4. `navigation` exposes controlled components.
5. `ui` can manage widget-local interaction state.
6. `api-core` handles HTTP concerns; domain API definitions stay in samples/projects.

## 3. API Usage Rules

1. Keep endpoint definitions typed.
2. Keep execution (`createApiExecutor`) in hooks/services, not inside low-level UI controls.
3. Handle `ApiError` in consumer layer with user-readable fallback.

## 4. Import Examples

Correct:

```ts
import { Panel, PanelRow, createApiExecutor } from 'Core';
```

Incorrect:

```ts
import Panel from 'Core/components/Panel';
import { sampleGridApi } from 'samples/grid-panel-sample/sampleGrid.api';
```

## 5. Testing Rules

1. Every Core module group should have at least one executable test over time.
2. v0.2 minimum tests must include:
- Button rendering/interaction
- Panel composition
- Layout behavior
- api-core utility behavior

## 6. Allowed Technical Debt (v0.2)

1. Single-package repository (no monorepo split yet)
2. CSS co-located with components
3. Limited sample count

## 7. Deferred to Later Milestones

1. Public package publishing
2. Multi-package build pipeline
3. Extended visual regression and accessibility automation

