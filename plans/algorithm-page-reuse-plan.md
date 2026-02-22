# Algorithm Page Reuse Plan

**Status:** Completed ✅

## Goal

Standardize algorithm pages by reusing shared panel components and a config-driven controls schema, so new algorithms can be added by swapping data-structure and algorithm modules plus config.

## Scope

- Replace per-algorithm panel builders with a shared panel system.
- Use a generic controls schema to render controls UI.
- Keep algorithm-specific logic in visualizer state and data modules.

## Target Architecture

### Shared Panel System

- **Shared Panel Builder** takes a `PanelConfig` object and returns `PanelDefinition[]` for [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx).
- **Shared Panel Components** live in a common folder and are parameterized by config and typed props.

### Controls Schema

- Config-driven structure describing:
  - Text inputs
  - Selects
  - Buttons
  - Playback controls
  - Range sliders
  - Optional grouped sections

### Reuse Flow

- Algorithm visualizer provides:
  - Controls config + handlers
  - Canvas config + data
  - Editor config + runner hooks
  - Learn-more config + presets

```mermaid
flowchart TD
  A[Algorithm Visualizer] --> B[Shared Panel Builder]
  B --> C[Controls Panel]
  B --> D[Canvas Panel]
  B --> E[Editor Panel]
  B --> F[Learn More Panel]
  C --> G[Controls Schema Renderer]
```

## Proposed Folder Structure

- `components/VisualizerPanels/`
  - `ControlsPanel/`
  - `CanvasPanel/`
  - `EditorPanel/`
  - `LearnMorePanel/`
  - `PanelBuilder/`
  - `index.ts`

## Data Contracts

### Controls Schema

- `ControlField` union:
  - `text`
  - `select`
  - `range`
  - `button`
  - `toggle`
- Each field includes:
  - `id`, `label`, `value`, `onChange`, `disabled`, `helpText`
  - `layout` hints like `fullWidth` or `group`

### PanelConfig

- `controls`: schema config + actions
- `canvas`: render config + status banner
- `editor`: code, markers, run, reset, preset load
- `learnMore`: content, presets, selection state

## Migration Steps

1. Extract common panel components for controls, editor, canvas, learn-more.
2. Build a shared panel builder that maps `PanelConfig` to layout panels.
3. Convert BFS and BST visualizers to feed configs rather than render bespoke panels.
4. Consolidate default layouts and storage keys into a shared pattern.
5. Document how to add a new algorithm page using only config and algorithm modules.

## New Algorithm Scaffold Checklist

1. Add data-structure module and algorithm module.
2. Add presets and learn-more data in catalog.
3. Implement visualizer state and event playback.
4. Provide `PanelConfig` for controls, canvas, editor, learn-more.
5. Register a route and page entry.

## Risks and Mitigations

- **Over-generalized controls**: start with a minimal schema matching BFS/BST, extend when a new algorithm needs it.
- **Layout differences**: keep default layout configurable per algorithm while reusing panel builder.
