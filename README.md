# Adding a new visualizer

This app is organized around small, self-contained visualizer feature folders. When adding a new data structure or algorithm demo, follow the same pattern so the UI stays consistent and easy to extend.

## Recommended file placement

Create a new folder under `components/` for the visualizer feature, for example:

- `components/MyAlgorithmVisualizer/MyAlgorithmVisualizer.tsx`
- `components/MyAlgorithmVisualizer/MyAlgorithmCanvas.tsx`
- `components/MyAlgorithmVisualizer/index.ts`

If the visualizer has a code sample or supporting static content, place it in `data/` alongside the other examples:

- `data/my-algorithm-code.ts`
- `data/my-algorithm-content.ts`

If the visualizer needs onboarding text or reusable copy, keep it in `data/visualizer-onboarding.ts` or add a focused data module with the same naming style used by the existing features.

## Naming conventions

Use PascalCase for React components and folders:

- `BfsVisualizer`
- `DfsVisualizer`
- `MergeSortVisualizer`
- `BstVisualizer`

Keep related files grouped by feature name. Prefer matching file names for the main visualizer, canvas, and any code editor or panel components.

## Where the algorithm logic lives

Put traversal, sorting, or step-generation logic close to the feature that uses it. For example:

- BFS / DFS: step construction, queue/stack logic, and node visitation helpers should live with the visualizer feature or in a small shared utility module if reused.
- Merge sort: splitting, merging, and animation step generation should stay near the merge-sort visualizer.
- BST: tree operations, layout calculation, and node positioning should be owned by the BST visualizer feature.

Keep the animation driver separate from the pure algorithm logic when possible. This makes it easier to test and to reuse the algorithm steps in different UI surfaces.

## State and animation patterns

Existing visualizers typically follow a pattern like this:

- React state stores the current step, selected node/value, play/pause status, speed, and any highlighted items.
- Pure helper functions generate a list of animation steps or snapshots.
- The canvas component renders the current visual state from that step data.
- Controls update state through small handlers instead of mutating algorithm data directly.

When building a new visualizer, prefer derived animation state over deeply nested mutable objects. That keeps the rendering predictable and makes it easier to reset or replay an algorithm.

## Wiring the visualizer into the app

After creating the feature, connect it to the rest of the app in the same places as the existing demos:

1. **Export the component** from the feature folder `index.ts`.
2. **Add the visualizer to the home/catalog data** in `data/explore-catalog.ts` if it should appear on the landing page.
3. **Update navigation or page routing** in the relevant app-level files so the new visualizer is reachable from the UI.
4. **Reuse the existing layout and panel components** where possible, especially `components/VisualizerLayout`, `components/VisualizerHeader`, and the shared UI primitives under `components/ui/`.
5. **Add or update onboarding text** if the new feature needs a short explanation for first-time users.

## Practical checklist

- Keep the component API consistent with the existing visualizers.
- Reuse shared UI patterns instead of introducing a new layout unless necessary.
- Prefer small helper modules over large feature files if the logic becomes complex.
- Add or update tests when the new visualizer introduces algorithm helpers or important rendering behavior.

Following these conventions should make new demos feel native to the project and reduce the amount of code needed to integrate them.
