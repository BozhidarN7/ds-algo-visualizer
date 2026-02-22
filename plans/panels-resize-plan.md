# Panel Resizing Plan (BST Visualizer)

**Status:** Completed ✅

## Goals

- Make every BST workspace panel resizable from all edges and corners.
- Enable resizing on `lg`/`md` breakpoints only; keep small screens fixed for usability.
- Preserve per-panel minimum sizes and persist layout updates in localStorage.
- Ensure resize handles are visible, accessible, and consistent with the design system.

## Current Context

- Layout and persistence are managed in [`VisualizerLayout`](components/VisualizerLayout/VisualizerLayout.tsx:1).
- Panel definitions (including min sizes) live in [`bst-panels`](components/BstVisualizer/utils/bst-panels.tsx:1).
- Global styles live in [`globals`](app/globals.css:1).

## Plan

### 1) Enable all resize handles in the grid

- Update [`VisualizerLayout`](components/VisualizerLayout/VisualizerLayout.tsx:1) to pass `resizeHandles` with all eight directions: `['s','w','e','n','sw','nw','se','ne']`.
- Keep `isResizable` enabled for `lg` and `md` breakpoints; disable for `sm`.

### 2) Add breakpoint-aware resizing behavior

- Extend `Responsive` configuration to include a `sm` breakpoint (e.g., 640).
- Track the active breakpoint (via `onBreakpointChange`) and set `isResizable` based on it.
- Ensure layout persistence uses the same stored layout while only disabling resizing behavior on `sm`.

### 3) Add resize handle styling and affordances

- Add global CSS in [`globals`](app/globals.css:1) to make edge+corner handles visible.
- Apply subtle sizes, hover/focus visibility, and appropriate cursors for each handle.
- Ensure handles remain accessible in light and dark themes.

### 4) Keep per-panel constraints consistent

- Use existing `minW`/`minH` in [`bst-panels`](components/BstVisualizer/utils/bst-panels.tsx:1).
- Optionally tune minimums if any panel becomes unusable after full-edge resizing.

### 5) Validate behavior

- Drag/resize all panels on `lg` and `md`.
- Confirm no overlap and bounded behavior remains enforced.
- Confirm layout persists via localStorage and restores properly.
- Confirm resizing is disabled on `sm` while drag and layout render remain stable.

## Mermaid Overview

```mermaid
flowchart TB
  Layout[VisualizerLayout]
  RGL[Responsive grid]
  Handles[All edge and corner handles]
  Breakpoints[lg md resizable]
  Small[sm not resizable]
  Persist[localStorage layout]

  Layout --> RGL
  RGL --> Handles
  RGL --> Breakpoints
  RGL --> Small
  RGL --> Persist
```

## File Touch List

- [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1)
- [`app/globals.css`](app/globals.css:1)
- [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1)
