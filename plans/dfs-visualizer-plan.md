# DFS Visualizer Plan

**Status:** Completed ✅

## Goal

Create a DFS (Depth-First Search) visualization page that mirrors the `/bfs` experience (layout, resizable/draggable panels, controls, learn more, code editor, onboarding tour) while implementing the DFS algorithm using a stack-based traversal with backtracking visualization.

## Scope Summary

- New route for DFS (target: `/dfs`) with the same layout structure as `/bfs`.
- DFS uses stack-based traversal with depth-first exploration and backtracking events.
- Clone visualizer UI structure with DFS-specific copy and controls.
- Add DFS presets + learn-more content in the explore catalog, mark DFS as `live`.
- Onboarding tour for `/dfs` using existing `data-tour` hooks.
- Keep drag/resize and layout persistence via existing `VisualizerLayout`.

## Current State

- DFS entry already exists in [`data/explore-catalog.ts`](data/explore-catalog.ts:241) with:
  - Route: `/graphs/dfs`
  - Status: `coming-soon`
  - Description: "Stack-driven traversal that dives deep before backtracking."

## Key Differences from BFS

| Aspect         | BFS                                   | DFS                                            |
| -------------- | ------------------------------------- | ---------------------------------------------- |
| Data Structure | Queue (FIFO)                          | Stack (LIFO)                                   |
| Traversal      | Level-by-level                        | Depth-first                                    |
| Event Types    | `visit`, `enqueue`, `dequeue`, `edge` | `visit`, `push`, `pop`, `explore`, `backtrack` |
| Visual Focus   | Layer expansion                       | Path exploration + backtracking                |

## Proposed Architecture

```mermaid
flowchart LR
  Page[/dfs page/]
  Header[VisualizerHeader]
  Visualizer[DfsVisualizer]
  Layout[VisualizerLayout]
  Panels[Dfs panels]
  Controls[DfsControls]
  Canvas[DfsCanvas]
  LearnMore[DfsLearnMorePanel]
  Editor[DfsCodeEditor]
  Data[Graph data + DFS events]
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

## File Map

### New Files to Create

- **Route**: [`app/dfs/page.tsx`](app/dfs/page.tsx)
- **Visualizer components**:
  - [`components/DfsVisualizer/DfsVisualizer.tsx`](components/DfsVisualizer/DfsVisualizer.tsx)
  - [`components/DfsVisualizer/DfsCanvas.tsx`](components/DfsVisualizer/DfsCanvas.tsx)
  - [`components/DfsVisualizer/index.ts`](components/DfsVisualizer/index.ts)
  - [`components/DfsVisualizer/utils/dfs-panels.tsx`](components/DfsVisualizer/utils/dfs-panels.tsx)
  - [`components/DfsVisualizer/utils/dfs-layout.ts`](components/DfsVisualizer/utils/dfs-layout.ts)
  - [`components/DfsVisualizer/utils/dfs-helpers.ts`](components/DfsVisualizer/utils/dfs-helpers.ts)
- **Code editor**:
  - [`components/DfsCodeEditor/DfsCodeEditor.tsx`](components/DfsCodeEditor/DfsCodeEditor.tsx)
  - [`components/DfsCodeEditor/utils/runner.ts`](components/DfsCodeEditor/utils/runner.ts)
  - [`components/DfsCodeEditor/index.ts`](components/DfsCodeEditor/index.ts)
- **Data + Algorithms**:
  - [`data-structures/graphs/dfs/index.ts`](data-structures/graphs/dfs/index.ts)
  - [`data-structures/graphs/dfs/dfs.types.ts`](data-structures/graphs/dfs/dfs.types.ts)
  - [`data-structures/graphs/dfs/dfs.graph.ts`](data-structures/graphs/dfs/dfs.graph.ts)
  - [`data-structures/graphs/dfs/dfs.animations.ts`](data-structures/graphs/dfs/dfs.animations.ts)
  - [`algorithms/graphs/dfs/index.ts`](algorithms/graphs/dfs/index.ts)
  - [`algorithms/graphs/dfs/dfs.traversal.ts`](algorithms/graphs/dfs/dfs.traversal.ts)
  - [`data/dfs-code.ts`](data/dfs-code.ts)

### Files to Update

- [`data/explore-catalog.ts`](data/explore-catalog.ts) - Update DFS entry with `status: 'live'`, add `learnMore` and `presets`
- [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts) - Add DFS tour steps under `/dfs` key
- [`docs/Project-Assignment.md`](docs/Project-Assignment.md) - Document the DFS implementation

## Implementation Steps

### Step 1: Create DFS Data Structures and Types

Create [`data-structures/graphs/dfs/`](data-structures/graphs/dfs/) directory with:

1. **dfs.types.ts** - Define DFS-specific types:
   - Reuse `GraphNode`, `GraphEdge`, `Graph` from BFS (same graph model)
   - Define `DfsEventType`: `'visit' | 'push' | 'pop' | 'explore' | 'backtrack'`
   - Define `DfsEvent` with appropriate metadata for backtracking

2. **dfs.graph.ts** - Graph utilities (can reuse from BFS):
   - `createGraph`, `addNode`, `addEdge`
   - `findNode`, `buildAdjacencyList`

3. **dfs.animations.ts** - Event creation:
   - `createEvent(type, nodeId, value, meta)` function

4. **index.ts** - Barrel exports

### Step 2: Create DFS Traversal Algorithm

Create [`algorithms/graphs/dfs/dfs.traversal.ts`](algorithms/graphs/dfs/dfs.traversal.ts):

```typescript
// Pseudo-code for DFS events
function traverseDfs(graph: Graph, startNodeId: GraphNodeId): DfsTraversalResult {
  // Use stack (array) instead of queue
  // Events to emit:
  // - 'push': when node is pushed onto stack
  // - 'visit': when node is processed
  // - 'explore': when exploring an edge to unvisited node
  // - 'backtrack': when returning from a node (popping from stack)
  // - 'pop': when stack is exhausted (DFS complete)
}
```

Key considerations:

- Track visited nodes to avoid cycles
- Emit backtracking events to visualize the return path
- Support recursive-like behavior with explicit stack for visualization

### Step 3: Create DFS Code Template

Create [`data/dfs-code.ts`](data/dfs-code.ts) with:

- Graph types (can mirror BFS)
- `createEvent` helper
- `buildAdjacencyList` helper
- `traverseDfs` function with stack-based implementation
- Export as `dfsFullSource` for presets

### Step 4: Create DFS Visualizer Components

Clone and adapt BFS components for DFS:

1. **DfsVisualizer.tsx** - Main component:
   - State: graph, startNode, events, speed, presets, editorCode, etc.
   - Use `traverseDfs` instead of `traverseBfs`
   - Use `executeDfsRunner` for code execution

2. **DfsCanvas.tsx** - Canvas component:
   - Can reuse BFS canvas with minor modifications
   - Display active node highlight
   - Optionally show stack state or path

3. **dfs-layout.ts** - Layout builder:
   - Same as BFS (`buildLayout(graph)`)
   - Returns `{ nodes, edges }` for ReactFlow

4. **dfs-helpers.ts** - Playback hooks:
   - Same `useEventPlayback` hook as BFS
   - `parseNodeInput` utility

5. **dfs-panels.tsx** - Panel configuration:
   - DFS-specific copy ("Run DFS" instead of "Run BFS")
   - Same panel structure: controls, canvas, editor, learn-more

### Step 5: Create DFS Code Editor

Clone BFS code editor:

1. **DfsCodeEditor.tsx** - Editor component
2. **runner.ts** - Code execution:
   - `executeDfsRunner(code, graph, helpers)`
   - Provide `createEvent` and `traverseDfs` to runner
3. **index.ts** - Barrel exports

### Step 6: Create DFS Route

Create [`app/dfs/page.tsx`](app/dfs/page.tsx):

```typescript
import DfsVisualizer from '@/components/DfsVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';
import exploreCatalog from '@/data/explore-catalog';

function getDfsEntry() {
  return exploreCatalog
    .flatMap((category) => category.entries)
    .find((entry) => entry.route === '/dfs');
}

export default function DfsPage() {
  const dfsEntry = getDfsEntry();

  return (
    <main className="bg-background text-foreground">
      <VisualizerHeader title="Depth-First Search" />
      <DfsVisualizer learnMore={dfsEntry?.learnMore} presets={dfsEntry?.presets} />
    </main>
  );
}
```

### Step 7: Update Explore Catalog

Update DFS entry in [`data/explore-catalog.ts`](data/explore-catalog.ts:241):

```typescript
{
  title: 'Depth-First Search (DFS)',
  description: 'Stack-driven traversal that dives deep before backtracking.',
  route: '/dfs',  // Change from '/graphs/dfs' to match BFS pattern
  status: 'live',  // Change from 'coming-soon'
  tags: ['graph', 'traversal'],
  learnMore: {
    summary: 'Depth-first search explores a graph by going deep before backtracking, using a stack to track the path.',
    keyPoints: [
      'A stack ensures the most recently discovered nodes are explored first.',
      'Backtracking reveals the depth-first nature of the traversal.',
      'Useful for detecting cycles, topological sorting, and pathfinding.',
    ],
    operations: [
      { label: 'Push', detail: 'Add newly discovered neighbors to the stack.' },
      { label: 'Visit', detail: 'Process nodes as they are popped from the stack.' },
      { label: 'Backtrack', detail: 'Return to previous node when no more unvisited neighbors.' },
    ],
    complexity: [
      { label: 'Time', detail: 'O(V + E) for vertices and edges.' },
      { label: 'Space', detail: 'O(V) for the stack and visited set.' },
    ],
  },
  presets: [
    // Similar preset structure as BFS
  ],
},
```

### Step 8: Add DFS Onboarding

Add DFS tour in [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts):

```typescript
'/dfs': {
  storageKey: 'visualizer-onboarding-v1:/dfs',
  steps: [
    {
      element: '[data-tour="visualizer-layout"]',
      popover: {
        title: 'DFS workspace',
        description: 'Drag and resize panels to create your ideal learning layout.',
        side: 'bottom',
        align: 'start',
      },
    },
    // ... similar structure to BFS tour with DFS-specific copy
  ],
},
```

### Step 9: Update Documentation

Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) to reflect the DFS implementation.

## DFS Event Types Specification

| Event Type  | Description                   | Metadata                                |
| ----------- | ----------------------------- | --------------------------------------- |
| `push`      | Node pushed onto stack        | `message`: "Pushed node X to stack"     |
| `visit`     | Node being processed          | `message`: "Visiting node X"            |
| `explore`   | Exploring edge to neighbor    | `from`, `to`                            |
| `backtrack` | Returning from node           | `message`: "Backtracking from X"        |
| `pop`       | Stack exhausted, DFS complete | `message`: "Stack empty. DFS complete." |

## Preset Ideas for DFS

1. **Linear path** - Simple A→B→C→D to show push/pop sequence
2. **Branching tree** - Show how DFS dives deep then backtracks
3. **Cycle detection** - Show visited tracking with backtracking
4. **Maze-like** - Complex graph to show depth-first exploration

## Route Decision

- **Current catalog entry**: `/graphs/dfs`
- **Recommended**: `/dfs` (to match BFS pattern at `/bfs`)
- **Action needed**: Update catalog route from `/graphs/dfs` to `/dfs`

## Dependencies

- ReactFlow (already used by BFS)
- Monaco Editor (already used by BFS)
- Driver.js (for onboarding)
- Existing panel system (VisualizerLayout, build-panels)
