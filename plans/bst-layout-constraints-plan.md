# BST Layout Docking + Resizing Guardrails Plan

**Status:** Completed ✅

## Summary

Enhance the BST visualizer workspace to keep layouts usable by enforcing per-panel minimum sizes, grid boundary constraints, and safe reset behavior. The focus is on ensuring the canvas remains the dominant area while preventing the code editor and controls from collapsing into unusable sizes. Implementation centers on [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1) and the panel definitions in [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1).

## Goals

- Preserve dockable/resizable behavior while preventing unusable layouts.
- Enforce per-panel min sizes, with the canvas guaranteed to remain larger.
- Keep all panels within grid bounds and prevent overlap.
- Maintain an always-available reset action that restores a safe default layout.

## Current Context

- Panels are registered via [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1).
- Layout rendering and persistence live in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1).
- Default layout already exists and persists via localStorage.

## Proposed Constraints

### 1) Per-Panel Minimum Sizes

Define min sizes per panel and pass to the grid layout items so resizing cannot shrink them below thresholds.

- **Canvas**: largest min size (e.g., minW 6, minH 8)
- **Controls**: compact but usable (e.g., minW 3, minH 5)
- **Editor**: text-heavy (e.g., minW 3, minH 7)
- **Learn more**: smaller, scrollable (e.g., minW 4, minH 4)

These values should be expressed in grid units to align with `react-grid-layout` sizing.

### 2) Grid Boundary Enforcement

- Ensure `isBounded` is enabled in `Responsive` so panels stay within container bounds.
- Confirm `preventCollision` or `compactType` behavior is set to avoid overlapping layouts.

### 3) Layout Validation and Auto-Correct

On `onLayoutChange`, validate that:

- Every panel meets its minimum size
- All panels remain within valid grid coordinates
- No missing panels exist after drag/resize

If invalid, auto-correct to a safe layout by:

- Clamping size to minW/minH
- Replacing the invalid layout with `defaultLayout` if any panel fails validation

### 4) Reset Layout UX

- Keep Reset layout button visible at all times in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1).
- Reset should clear any invalid localStorage entry and apply `defaultLayout`.

## Implementation Steps

1. Add minW/minH metadata to `PanelDefinition` in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1).
2. Populate per-panel min sizes in [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1).
3. Pass minW/minH into grid layout items when rendering panels.
4. Add layout validation logic on `onLayoutChange` to enforce constraints and auto-correct when needed.
5. Verify persistence works only for valid layouts; fallback to `defaultLayout` on invalid state.

## Mermaid Flow

```mermaid
flowchart TB
  UserDrag[User drags or resizes panel]
  GridUpdate[Grid layout updates]
  Validate[Validate layout sizes + bounds]
  Valid[Layout valid]
  Invalid[Layout invalid]
  Save[Persist layout]
  Reset[Restore default layout]

  UserDrag --> GridUpdate
  GridUpdate --> Validate
  Validate --> Valid
  Validate --> Invalid
  Valid --> Save
  Invalid --> Reset
```

## Open Questions

- Finalize exact minW/minH per panel in grid units.
- Decide whether to clamp invalid sizes or always reset to default.
