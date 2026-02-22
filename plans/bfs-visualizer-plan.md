# BFS Visualizer Plan

**Status:** Completed ✅

## Goal

Create a new BFS visualization page that mirrors the `/bst` experience (layout, resizable/draggable panels, controls, learn more, code editor, onboarding tour) while switching the underlying data structure and algorithm to graph BFS.

## Scope Summary

- New route for BFS (target: `/bfs`) with the same layout structure as `/bst`.
- New graph data model + BFS traversal events and playback.
- Clone visualizer UI structure with BFS-specific copy and controls.
- Add BFS presets + learn-more content in the explore catalog, mark BFS as `live`.
- Onboarding tour for `/bfs` using existing `data-tour` hooks so it works on first visualization visit.
- Keep drag/resize and layout persistence via existing `VisualizerLayout`.

## Proposed Architecture (mirrors `/bst`)

```mermaid
flowchart LR
  Page[/bfs page/]
  Header[VisualizerHeader]
  Visualizer[BfsVisualizer]
  Layout[VisualizerLayout]
  Panels[Bfs panels]
  Controls[BfsControls]
  Canvas[BfsCanvas]
  LearnMore[BfsLearnMorePanel]
  Editor[BfsCodeEditor]
  Data[Graph data + BFS events]
  Onboarding[visualizer-onboarding]

  Page --> Header
  Page --> Visualizer
  Visualizer --> Layout
  Layout --> Panels
  Panels --> Controls
  Panels --> Canvas
  Panels --> LearnMore
  Panels --> Editor
  Visualizer --> Data
  Visualizer --> Onboarding
```

## File Map (planned)

- New route: [`app/bfs/page.tsx`](app/bfs/page.tsx)
- New visualizer entry point: [`components/BfsVisualizer/BfsVisualizer.tsx`](components/BfsVisualizer/BfsVisualizer.tsx)
- New BFS visualizer components:
  - [`components/BfsVisualizer/BfsCanvas.tsx`](components/BfsVisualizer/BfsCanvas.tsx)
  - [`components/BfsVisualizer/BfsControls.tsx`](components/BfsVisualizer/BfsControls.tsx)
  - [`components/BfsVisualizer/BfsLearnMorePanel.tsx`](components/BfsVisualizer/BfsLearnMorePanel.tsx)
  - [`components/BfsVisualizer/index.ts`](components/BfsVisualizer/index.ts)
  - [`components/BfsVisualizer/utils/bfs-panels.tsx`](components/BfsVisualizer/utils/bfs-panels.tsx)
  - [`components/BfsVisualizer/utils/bfs-layout.ts`](components/BfsVisualizer/utils/bfs-layout.ts)
  - [`components/BfsVisualizer/utils/bfs-helpers.ts`](components/BfsVisualizer/utils/bfs-helpers.ts)
- New BFS code editor utilities (clone behavior of BST runner):
  - [`components/BfsCodeEditor/BfsCodeEditor.tsx`](components/BfsCodeEditor/BfsCodeEditor.tsx)
  - [`components/BfsCodeEditor/utils/runner.ts`](components/BfsCodeEditor/utils/runner.ts)
  - [`components/BfsCodeEditor/index.ts`](components/BfsCodeEditor/index.ts)
- Data + algorithms:
  - [`data-structures/graphs/bfs/*`](data-structures/graphs/bfs)
  - [`algorithms/graphs/bfs/*`](algorithms/graphs/bfs)
  - [`data/bfs-code.ts`](data/bfs-code.ts)
- Catalog + onboarding:
  - [`data/explore-catalog.ts`](data/explore-catalog.ts)
  - [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts)
- Documentation update after implementation:
  - [`docs/Project-Assignment.md`](docs/Project-Assignment.md)

## Behavior Parity Checklist

- Same four panels and layout defaults as BST with drag/resize/persist (`storageKey` unique for BFS).
- Controls area includes: input field(s), BFS run action(s), playback controls, speed.
- Canvas uses ReactFlow with graph nodes + edges.
- Learn-more panel includes overview, key ideas, operations, complexity, presets.
- Code editor runs BFS helper runner and emits events for playback.
- Onboarding tour uses the same `data-tour` attributes so steps align.

## Planned Steps (implementation)

1. Add BFS graph data model + BFS event schema under `data-structures` and `algorithms`.
2. Clone BST visualizer components for BFS with graph-specific logic and copy.
3. Implement BFS layout builder for graph nodes and edges (e.g., fixed positions or simple layout algorithm) and connect to canvas.
4. Add BFS code editor runner and BFS presets (values, graph edges, starting node).
5. Add `/bfs` route and update `data/explore-catalog.ts` to mark BFS `live` with learn-more and presets.
6. Add onboarding config for `/bfs` in [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts).
7. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation.

## Decisions

- Graph layout uses fixed preset coordinates per dataset.
- Controls: start node input + run/reset only (no add edge/node yet).

## Status

- **Status:** In progress
