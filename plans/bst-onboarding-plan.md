# Visualizer Onboarding Flow Plan (React Joyride)

**Status:** Completed ✅

## Goals

- Add a guided onboarding flow on any visualizer page that highlights every major feature.
- Auto-start the tour once on first visit to a given visualizer, allow skip, and remember completion in localStorage.
- Cover the code editor, canvas, learn-more panel, presets, and all controls with short, focused tips.

## Scope

- Target pages: all visualizer routes (e.g., [`app/bst/page.tsx`](app/bst/page.tsx)).
- Primary container: visualizer-specific root components (BST now, others later).
- Panels/layout: shared layout shell [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1) plus visualizer-specific panel builders.

## UX Behavior

- Auto-start on first visit to the specific visualizer page the user lands on first.
- Persist completion in localStorage per visualizer (e.g., `visualizer-onboarding-v1:{route}`).
- Allow skip and close at any time.
- Show progress (step x of y).
- Use spotlight click-through to keep UI interactive during the tour.

## Proposed Step Sequence (6–8 steps)

1. **Workspace overview**
   - Target: layout container or first panel header.
   - Copy: Quick intro to the workspace and draggable panels.
2. **Controls panel: node operations**
   - Target: controls panel root or input section.
   - Copy: Explain insert/search/delete and the node value input.
3. **Controls panel: traversal + playback**
   - Target: traversal controls + speed/playback cluster.
   - Copy: Traversal selection, speed slider, and play/step/reset.
4. **Canvas**
   - Target: canvas panel root.
   - Copy: The tree visual updates and highlights current events.
5. **Learn more panel**
   - Target: learn more panel root.
   - Copy: Tabs with concepts, operations, and complexity.
6. **Presets**
   - Target: presets tab content (select + load button).
   - Copy: Load curated trees to explore behavior quickly.
7. **Code editor**
   - Target: editor panel root.
   - Copy: Run and tweak the preset code to generate custom events.

## Tour Registry Strategy (multi-visualizer)

- Create a small registry keyed by route or visualizer id.
- Each entry provides `steps`, `storageKey`, and optional `theme` overrides.
- Visualizer pages read from registry and start their own tour when first visited.

Example registry shape (conceptual):

```ts
type TourConfig = {
  storageKey: string;
  steps: Array<{ target: string; title?: string; content: string }>;
};

const visualizerTours: Record<string, TourConfig> = {
  '/bst': { storageKey: 'visualizer-onboarding-v1:/bst', steps: [...] },
  // future visualizers here
};
```

## Data-Tour Targets (attributes to add)

- Prefer generic IDs so they can be reused across visualizers:
  - `data-tour=visualizer-layout`
  - `data-tour=visualizer-controls`
  - `data-tour=visualizer-traversal`
  - `data-tour=visualizer-playback`
  - `data-tour=visualizer-canvas`
  - `data-tour=visualizer-learn-more`
  - `data-tour=visualizer-presets`
  - `data-tour=visualizer-code-editor`

## Implementation Plan (Code Mode)

1. Add React Joyride dependency (latest version).
2. Create a shared tour registry (e.g., `data/visualizer-onboarding.ts`).
3. Visualizer pages read their tour config by route or visualizer id.
4. Add `data-tour` attributes to panel wrappers and key UI regions in:
   - [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1)
   - [`components/BstVisualizer/BstControls.tsx`](components/BstVisualizer/BstControls.tsx:1)
   - [`components/BstVisualizer/BstCanvas.tsx`](components/BstVisualizer/BstCanvas.tsx:1)
   - [`components/BstVisualizer/BstLearnMorePanel.tsx`](components/BstVisualizer/BstLearnMorePanel.tsx:1)
   - [`components/BstCodeEditor/BstCodeEditor.tsx`](components/BstCodeEditor/BstCodeEditor.tsx:1)
5. Implement Joyride state in the visualizer root component (BST now, others later):
   - Local state for `run` and `stepIndex`.
   - LocalStorage check to auto-start once per visualizer.
6. Wire Joyride UI styling to match design system tokens (light/dark friendly).
7. Add a helper to mark completion in localStorage on finish/skip.
8. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation.

## Risks / Notes

- Panel layout is dynamic; targets should be attached to stable wrappers (panel containers).
- On small screens, ensure Joyride placement uses `center` or `auto` fallback.
- Registry should allow visualizers with different panels to omit irrelevant steps.

## Mermaid Overview

```mermaid
flowchart TB
  Entry[User opens BST page] --> Check[Check localStorage flag]
  Check -->|Not seen| Start[Start Joyride]
  Check -->|Seen| Skip[Do not run]
  Start --> Steps[Run step sequence]
  Steps --> Done[Finish or skip]
  Done --> Persist[Save completion flag]
```
