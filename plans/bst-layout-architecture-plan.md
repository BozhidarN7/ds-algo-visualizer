# BST Layout Architecture Plan

**Status:** Completed ✅

## Goals

- Move the BST visualizer away from the fixed `max-w-6xl` container and into a workspace-style layout that can be resized and rearranged (LeetCode-like).
- Make these panels movable/resizable: controls, code editor, canvas, learn-more.
- Persist user layout locally (localStorage) so the workspace restores across sessions.
- Provide a scalable architecture so future visualizers can register panels without reworking the layout system.

## Current Context (constraints)

- The BST page composes the layout in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:250) with `max-w-6xl` and a 2-column grid.
- Panels today:
  - Controls: [`components/BstVisualizer/BstControls.tsx`](components/BstVisualizer/BstControls.tsx:1)
  - Code editor: [`components/BstCodeEditor/BstCodeEditor.tsx`](components/BstCodeEditor/BstCodeEditor.tsx:1)
  - Canvas: [`components/BstVisualizer/BstCanvas.tsx`](components/BstVisualizer/BstCanvas.tsx:1)
  - Learn-more panel: [`components/BstVisualizer/BstLearnMorePanel.tsx`](components/BstVisualizer/BstLearnMorePanel.tsx:1)

## Proposed Layout Architecture

### 1) Workspace Shell + Grid Panel Manager (react-grid-layout)

- Create a top-level workspace shell that spans the full width, with a header and a grid-based layout region.
- Use `react-grid-layout` to render panels in a responsive grid with drag + resize handles.
- Enable drag-and-drop rearrangement within the grid and persistence.

**Why:** This mirrors LeetCode’s rearrangeable workspace feel while keeping implementation simpler than full docking/tabs.

### 2) Default Layout (initial arrangement)

- **Right/Main:** Canvas panel (largest area).
- **Left column (stacked):** Controls above Code Editor.
- **Bottom row:** Learn-more panel spanning width under the canvas (or under main region only).

This preserves current mental model while unlocking resizable/dockable behavior.

### 3) Responsive Behavior

- **≥ 1280px:** Full grid layout with drag handles + resizers.
- **768–1279px:** Two-column grid (canvas + a stacked column for controls/editor), learn-more spans full width below.
- **< 768px:** Linear stack with collapsible sections (no drag). Persisted layout applies only to desktop breakpoint to avoid broken mobile UX.

### 4) Panel Registry + Layout State Model

Define a registry that maps `panelId` → component + constraints:

```ts
type PanelDefinition = {
  id: 'canvas' | 'controls' | 'editor' | 'learn-more';
  title: string;
  component: ReactNode;
  minSize?: number;
  defaultSize?: number;
  preferredRegion?: 'left' | 'right' | 'bottom' | 'main';
};
```

Persist a serialized grid layout structure:

```ts
type LayoutState = {
  version: 1;
  breakpoint: 'desktop';
  layout: Array<{ i: string; x: number; y: number; w: number; h: number }>;
};
```

Store under `localStorage` key `bst-layout-v1`.

### 5) VisualizerLayout Wrapper

- Introduce a generic layout wrapper (e.g. `VisualizerLayout`) that accepts panel registry + initial layout state.
- BST-specific state remains in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1), but layout moves into the wrapper so other pages can reuse.

### 6) Drag/Resize UX

- Panels have a header with a drag handle, title, and optional actions (reset layout).
- Resizable grid handles appear per panel (react-grid-layout default).
- Provide a “Reset layout” action to restore defaults and clear localStorage.

## Mermaid Overview

```mermaid
flowchart TB
  Header[VisualizerHeader]
  Layout[VisualizerLayout]
  LeftCol[Left region]
  MainArea[Main region]
  Bottom[Bottom region]
  Controls[Controls panel]
  Editor[Code editor panel]
  Canvas[Canvas panel]
  LearnMore[Learn more panel]

  Header --> Layout
  Layout --> LeftCol
  Layout --> MainArea
  Layout --> Bottom
  LeftCol --> Controls
  LeftCol --> Editor
  MainArea --> Canvas
  Bottom --> LearnMore
```

## Persistence Strategy (localStorage)

- On initial load, attempt to hydrate `bst-layout-v1` and validate schema.
- If invalid or mismatched version, fall back to default layout.
- Persist updates on drag/resize events with a short debounce.
- Scope persistence to desktop breakpoint only.

## Refactor Touchpoints

- Replace the fixed grid in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:250) with a layout wrapper.
- Extract panel containers as layout-managed children (render each existing component inside a panel container).
- Add a layout store/hook (likely `useLayoutState`) near the layout wrapper.

## Risks / Constraints

- Grid library must support React 18 + Next.js client components.
- `react-grid-layout` requires width measurement and can be sensitive to SSR; must render in client-only layout wrapper.
- Need to ensure React Flow canvas sizing responds to container resize events.

## Open Questions

- Confirm whether learn-more should become collapsible on medium screens.
- Confirm minimum sizes for code editor and canvas to avoid unusable states.

## Next Steps (for implementation mode)

1. Add `react-grid-layout` (and dependency `react-resizable`) at latest versions.
2. Build `VisualizerLayout` + panel registry around the grid.
3. Wire BST panels into the new layout and add persistence.
4. Validate responsive breakpoints + reset behavior.
5. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md:1) with the new layout architecture once implemented.
