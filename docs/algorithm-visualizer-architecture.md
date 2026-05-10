# Algorithm Visualizer Architecture and Data Flow

This guide explains how the algorithm visualizers in this repository are structured, how data moves from user input to rendered animation state, and where the most important logic lives.

The goal is to help contributors understand the system quickly without needing to trace every component manually.

---

## High-level architecture

The app is organized around a simple pattern:

1. **User input** is entered in the UI or loaded from example data.
2. **Algorithm helpers** parse the input and generate a sequence of steps.
3. **Visualizer state** stores those steps and advances through them over time.
4. **Canvas / view components** render the current step.
5. **Editor / controls** let the user change input, start, pause, reset, or step through the algorithm.

In practice, each visualizer follows the same broad flow, even if the underlying algorithm differs:

- **BST**: build/insert/search operations become node and traversal steps.
- **BFS**: queue-based traversal steps drive highlight updates.
- **DFS**: stack/recursive traversal steps drive node visit order.
- **Merge sort**: split/merge steps drive array comparisons and swaps.

---

## End-to-end data flow

### 1) Input parsing

User input usually starts as text or structured sample data. Parsing is the first step before any animation can happen.

Typical responsibilities here:

- Convert text into numbers, nodes, or traversal targets.
- Validate formatting and reject invalid values early.
- Normalize edge cases such as extra spaces, empty input, or duplicate values.

Examples of input sources in the repo include:

- code editor content for algorithm demonstrations
- preloaded example data in `data/*.ts`
- UI controls that set initial arrays, targets, or tree values

If parsing fails, the visualizer should stop before creating animation steps and show a safe, understandable state.

### 2) Algorithm helper functions produce steps

Each algorithm visualizer relies on helper logic that turns raw input into a list of steps. These helpers are the bridge between "algorithm logic" and "animation logic".

A step usually represents one meaningful state change, such as:

- visiting a node
- comparing two values
- swapping elements
- enqueueing or dequeueing a value
- highlighting a subtree or path
- marking completion or failure

The helpers typically return a sequence of plain data objects rather than directly mutating UI state. This makes the logic easier to test and easier to replay.

#### Example step flow

- Parse input
- Initialize algorithm state
- Run algorithm logic
- Record each meaningful action as a step
- Pass the step list to the visualizer

#### Why this matters

Separating algorithm steps from rendering allows the UI to:

- replay the same run consistently
- pause and resume cleanly
- step forward one frame at a time
- support debugging and future test coverage

---

## State transitions used for animation and highlights

The visualizers usually keep a small amount of runtime state that tracks the current frame and the visible highlights.

Common pieces of state include:

- **current step index**
- **active nodes or array indices**
- **visited / processed items**
- **comparison / selection / swap highlights**
- **playback status** such as running, paused, or complete
- **speed / delay** for animation timing

The important pattern is that the visualizer does not recompute the full algorithm every render. Instead, it consumes a precomputed list of steps and updates view state as the step index changes.

### Typical state transition pattern

1. User clicks **Run**.
2. The visualizer resets state and loads a fresh step list.
3. A timer advances the current step index.
4. The rendered canvas reads the active step and updates highlights.
5. If the run finishes, the playback state becomes complete.
6. User can reset to return to the initial state.

### Common highlight types

Depending on the visualizer, a step may highlight:

- a node being visited
- a frontier/queue/stack item
- an array pair being compared
- the source and destination of a swap
- the final result path or sorted output

These highlights are usually derived from the current step, not stored as separate long-lived algorithm state.

---

## UI components that consume the state

The repository splits the visualizer experience into a few reusable layers.

### Visualizer shells

These components coordinate the overall experience:

- `components/BstVisualizer/BstVisualizer.tsx`
- `components/BfsVisualizer/BfsVisualizer.tsx`
- `components/DfsVisualizer/DfsVisualizer.tsx`
- `components/MergeSortVisualizer/MergeSortVisualizer.tsx`

They typically manage:

- input and control wiring
- algorithm execution trigger
- play/pause/reset state
- passing computed steps down to the canvas

### Canvas / rendering components

These files are responsible for the visual output:

- `components/BstVisualizer/BstCanvas.tsx`
- `components/BfsVisualizer/BfsCanvas.tsx`
- `components/DfsVisualizer/DfsCanvas.tsx`
- `components/MergeSortVisualizer/MergeSortCanvas.tsx`

They usually consume:

- the current step
- highlight metadata
- layout positions or tree/array structure
- display options such as theme or animation speed

Their job is to render the current algorithm frame, not to decide algorithm behavior.

### Editors and control panels

Some visualizers include code editing or control panels:

- `components/MergeSortCodeEditor/MergeSortCodeEditor.tsx`
- `components/DfsCodeEditor/DfsCodeEditor.tsx`
- `components/VisualizerPanels/*`
- `components/VisualizerLayout/VisualizerLayout.tsx`

These components handle user interaction, customization, and layout concerns.

### Shared UI pieces

General app UI lives in reusable components such as:

- `components/ui/*`
- `components/ThemeToggle/*`
- `components/ThemeProvider/*`
- `components/HomePreview/*`
- `components/ExploreCatalog/*`

These are not algorithm-specific, but they frame how the visualizers are presented throughout the app.

---

## Important file and directory map

This is a practical map of the main places contributors usually need to inspect.

### Visualizer implementations

- `components/BstVisualizer/`
- `components/BfsVisualizer/`
- `components/DfsVisualizer/`
- `components/MergeSortVisualizer/`

### Algorithm source data and sample snippets

- `data/bst-code.ts`
- `data/bfs-code.ts`
- `data/dfs-code.ts`
- `data/merge-sort-code.ts`
- `data/explore-catalog.ts`
- `data/visualizer-onboarding.ts`

### Shared layout and navigation

- `components/VisualizerLayout/`
- `components/VisualizerPanels/`
- `app/page.tsx`
- `app/layout.tsx`

### Tests

- `__tests__/page.test.tsx`

### Documentation and project notes

- `README.md`
- `docs/Project-Assignment.md`
- `plans/*.md`

---

## Algorithm-specific flow examples

### BFS example

1. User provides a start node.
2. Input is parsed into a traversal target and graph/tree structure.
3. Helper logic initializes a queue.
4. Each dequeue, visit, and enqueue is recorded as a step.
5. The canvas highlights the current node and frontier.
6. Playback ends when the queue is empty.

### DFS example

1. User provides a start node.
2. Input is parsed and validated.
3. Helper logic explores recursively or via an explicit stack.
4. Each visit and backtrack becomes a step.
5. The canvas highlights active and completed nodes.
6. Playback ends when all reachable nodes are processed.

### BST example

1. User enters one or more values.
2. Values are parsed into a tree-building sequence.
3. Helper logic inserts/searches node by node.
4. Each comparison and navigation choice becomes a step.
5. The canvas highlights the current node and insertion path.
6. Final tree state is displayed after the last step.

### Merge sort example

1. User provides an array.
2. Input is parsed into numeric values.
3. Helper logic splits the array and generates merge steps.
4. Each comparison, overwrite, and swap-like transition becomes a step.
5. The canvas highlights compared indices and merged ranges.
6. Sorted output is shown at completion.

---

## Common edge cases

### Empty input

If the user submits no data, the system should avoid generating steps and should show a stable empty or initial state.

Recommended behavior:

- do not start playback
- show validation feedback or a harmless no-op result
- keep controls responsive for a new attempt

### Duplicates

Duplicates are common in several algorithms and should be handled intentionally.

Important considerations:

- BST insert behavior may place duplicates consistently on one side
- sorting algorithms should preserve correct ordering even with repeated values
- highlight logic should distinguish between equal values by index or node identity when needed

### Single-element structures

A one-item array or tree is an important boundary case.

Expected behavior:

- the algorithm may complete immediately or after a minimal number of steps
- the visualizer should still render a valid final state
- no out-of-bounds comparisons or null dereferences should occur

### Invalid formatting

Users may enter malformed values, extra separators, or unsupported labels.

The parser should reject invalid input gracefully rather than allowing the visualizer to fail later in the render cycle.

---

## Maintenance guidance

When changing or adding a visualizer, prefer this order of work:

1. Define the input format and validation rules.
2. Implement or update the helper that returns steps.
3. Verify the step objects are enough to drive rendering.
4. Update the canvas to consume the new step shape.
5. Add or update tests for parser/helper behavior where feasible.
6. Document any algorithm-specific edge cases.

This keeps the algorithm logic testable and the UI predictable.

---

## Quick mental model

A useful way to think about the system is:

**Input → Parse → Step generation → Playback state → Canvas rendering**

If a bug appears, first identify which stage owns the issue. Most problems fall into one of these buckets:

- parsing/validation
- step generation
- step-to-UI mapping
- playback timing/state resets
- rendering/layout

---

## Related files to inspect next

If you're new to the repo, start with:

- `README.md`
- `app/page.tsx`
- one visualizer pair such as `components/BfsVisualizer/BfsVisualizer.tsx` and `components/BfsVisualizer/BfsCanvas.tsx`
- the matching sample data in `data/bfs-code.ts`
- `docs/Project-Assignment.md`

Those files provide a practical entry point into the architecture described above.
