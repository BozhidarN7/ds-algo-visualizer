# BST Visualization Plan (Scalable Architecture)

**Status:** Completed ✅

## Objectives

- Define a scalable architecture for visualizing a Binary Search Tree (BST) that can expand to many data structures and algorithms.
- Store data-structure and algorithm source code in a root-level folder for clean separation and reuse.
- Identify best-in-class UI libraries for rendering interactive, accessible visualizations.

## Proposed Repo Structure (Scalable)

- `data-structures/`
  - `trees/`
    - `bst/`
      - `index.ts`
      - `bst.ts`
      - `bst.types.ts`
      - `bst.operations.ts`
      - `bst.animations.ts`
  - `graphs/`
    - `...`
- `algorithms/`
  - `trees/`
    - `bst/`
      - `index.ts`
      - `bst.traversals.ts`
      - `bst.balancing.ts`
  - `graphs/`
    - `...`
- `app/` (UI pages and route segments)
- `components/` (visualization UI components)

## Architecture Overview

1. **Core Models (data-structures/)**
   - Pure data structure logic, no UI coupling.
   - Stable APIs for insert/delete/search.

2. **Algorithm Modules (algorithms/)**
   - Traversals and algorithm steps that produce **step-by-step events**.
   - Events are consumed by UI playback to animate changes.

3. **Visualization Layer (components/)**
   - Stateless renderers + a controller that plays algorithm events.
   - Supports pause/step/rewind and adjustable speed.

4. **Scenario Definitions (optional later)**
   - JSON presets for demos, lessons, and tests.

## Event-Based Animation Contract

- Define a shared event schema:
  - `type`: insert | delete | visit | rotate | compare
  - `nodeId`, `value`, `meta`
- Algorithms emit a list of events; UI consumes them for playback.

## UI Library Recommendations (Best Options)

1. **React Flow**
   - Strong for node/edge UIs, panning/zooming, layout integration.
2. **D3 (d3-hierarchy + transitions)**
   - Flexible tree layouts and custom animations.
3. **Visx**
   - D3 power with React-friendly primitives.
4. **Konva (react-konva)**
   - Canvas-based rendering for performance at scale.
5. **Framer Motion**
   - Smooth animations for nodes/edges state changes.

## Initial BST Feature Scope

- Insert, search, delete
- Traversals: in-order, pre-order, post-order
- Visual playback with step controls and speed slider
- Node highlighting and comparison markers

## Mermaid: Data Flow

```mermaid
flowchart LR
  A[User Action] --> B[Algorithm Module]
  B --> C[Event Stream]
  C --> D[Visualizer Controller]
  D --> E[Renderer]
```

## Implementation Steps (for Code Mode)

1. Create root folders [`data-structures/`](data-structures/) and [`algorithms/`](algorithms/).
2. Add BST core types and operations in [`data-structures/trees/bst`](data-structures/trees/bst).
3. Add BST traversal algorithms that emit events in [`algorithms/trees/bst`](algorithms/trees/bst).
4. Build visualization components in [`components/`](components/) with a controller that consumes events.
5. Add UI route/page to render BST visualization.
6. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation.

## Notes

- Use event contracts to scale to new data structures without UI rewrites.
- Keep data/algorithm layers pure and testable.
- Prefer a layout engine (D3/Visx) for consistent tree spacing.
