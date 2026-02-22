# Agent Instructions

## Project Context

- This repository is a Next.js 16.2 canary app (`app/` router) for a data structures & algorithms visualizer.
- Goal: interactive, learner-friendly visualizers with draggable/resizable panels, code runners, and guided onboarding.

## App Map (Routes)

- `/` landing page: marketing + preview ([`app/page.tsx`](app/page.tsx:1))
- `/explore` catalog of live/coming-soon visualizers ([`app/explore/page.tsx`](app/explore/page.tsx:1))
- `/bst` Binary Search Tree visualizer ([`app/bst/page.tsx`](app/bst/page.tsx:1))
- `/bfs` Breadth-First Search visualizer ([`app/bfs/page.tsx`](app/bfs/page.tsx:1))

## Core Architecture (What to Know First)

### Visualizer Shell & Panels

- Workspace layout is powered by `react-grid-layout` in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1).
  - Layout is persisted per visualizer via `storageKey` and normalized for minimum sizes.
  - Resizing is disabled on `sm` breakpoints and enabled on `md`/`lg`.
- Shared panel system lives in [`components/VisualizerPanels`](components/VisualizerPanels/index.ts:1).
  - [`components/VisualizerPanels/PanelBuilder/build-panels.tsx`](components/VisualizerPanels/PanelBuilder/build-panels.tsx:1) builds the standard 4-panel layout: controls, editor, canvas, learn-more.
  - `PanelConfig` drives controls fields/actions, editor runner state, canvas messaging, and learn-more presets.

### Visualizer Implementations

- BFS visualizer: [`components/BfsVisualizer/BfsVisualizer.tsx`](components/BfsVisualizer/BfsVisualizer.tsx:1)
  - Panels composed in [`components/BfsVisualizer/utils/bfs-panels.tsx`](components/BfsVisualizer/utils/bfs-panels.tsx:1).
  - Uses graph data structure and traversal events from [`data-structures/graphs/bfs`](data-structures/graphs/bfs/index.ts:1) and [`algorithms/graphs/bfs`](algorithms/graphs/bfs/bfs.traversal.ts:1).
- BST visualizer: [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1)
  - Panels composed in [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1).
  - Uses tree operations + traversal events from [`data-structures/trees/bst`](data-structures/trees/bst/index.ts:1) and [`algorithms/trees/bst`](algorithms/trees/bst/bst.traversals.ts:1).

### Event Playback Model

- Both visualizers build event streams (`createEvent`) and feed them into playback hooks in:
  - BFS helpers: [`components/BfsVisualizer/utils/bfs-helpers.ts`](components/BfsVisualizer/utils/bfs-helpers.ts:1)
  - BST helpers: [`components/BstVisualizer/utils/bst-helpers.ts`](components/BstVisualizer/utils/bst-helpers.ts:1)
- Playback state powers the canvas highlight, event counts, and panel messages.

### Code Runner + Editor

- Monaco code runner utilities:
  - BFS runner: [`components/BfsCodeEditor/utils/runner.ts`](components/BfsCodeEditor/utils/runner.ts:1)
  - BST runner: [`components/BstCodeEditor/utils/runner.ts`](components/BstCodeEditor/utils/runner.ts:1)
- UI for the editor panel is shared: [`components/VisualizerPanels/EditorPanel/EditorPanel.tsx`](components/VisualizerPanels/EditorPanel/EditorPanel.tsx:1).

### Onboarding Tours

- Guided tours are defined in [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts:1) using Driver.js.
- Panels and layout include `data-tour` anchors used by the onboarding steps.

## Data & Content Sources

- Visualizer catalog + presets + learn-more content: [`data/explore-catalog.ts`](data/explore-catalog.ts:1).
- Preset code sources for code editor:
  - BFS: [`data/bfs-code.ts`](data/bfs-code.ts:1)
  - BST: [`data/bst-code.ts`](data/bst-code.ts:1)

## Adding a New Visualizer (Contributor Workflow)

1. **Route**: create `app/<slug>/page.tsx` that renders `VisualizerHeader` + new visualizer component.
2. **Catalog entry**: add entry under the correct category in [`data/explore-catalog.ts`](data/explore-catalog.ts:1), including `route`, `status`, `learnMore`, and `presets`.
3. **Data structures + algorithms**:
   - Add data structures under `data-structures/<domain>/<name>`.
   - Add traversal/operations under `algorithms/<domain>/<name>`.
4. **Visualizer component**: create `components/<Name>Visualizer/<Name>Visualizer.tsx`.
   - Use [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1).
   - Build panel config via [`components/VisualizerPanels/PanelBuilder/build-panels.tsx`](components/VisualizerPanels/PanelBuilder/build-panels.tsx:1).
5. **Presets + code**: wire preset data and code in the catalog and code files.
6. **Onboarding**: add steps to [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts:1) with appropriate `data-tour` anchors.
7. **Update docs**: reflect changes in [`docs/Project-Assignment.md`](docs/Project-Assignment.md:1) as required below.

## Documentation Update Requirement

- Regularly update [`docs/Project-Assignment.md`](docs/Project-Assignment.md:1) when implementing features, modules, or significant changes.
- Fill it out exactly as described in that document.
- Ensure it reflects current architecture, development process, challenges, tool usage, and evidence of working features.

## Tooling & Scripts

- Dev: `npm run dev` (runs Next.js with experimental HTTPS) via [`package.json`](package.json:1).
- Lint: `npm run lint` / `npm run lint:fix`.
- Format: `npm run format` / `npm run format:write`.
- Typecheck: `npm run typecheck`.

## Documentation Tooling Requirement

- Always use Context7 MCP when you need library/API docs, code generation, setup, or configuration steps.
- When asked to create a plan, save it under `/plans`.
- When finishing a plan from `/plans/`, mark it as completed.
- Do not implement plans marked **Status:** Completed ✅.

## Dependency Management

- When adding new packages, always install latest versions.

## Coding Conventions

- In JavaScript/TypeScript, always wrap single-line conditionals/loops in block braces.
- Use kebab-case for general file names.
- Use PascalCase for React component file names.
- Place each component in its own folder; name the folder and component the same in PascalCase.
- Prefer local scoping: component-specific utils/hooks live inside the component folder.
- Use barrel files to export components and related utils/hooks (e.g., `ComponentName/index.ts`).
- Prefer default exports.
- Use function declarations when creating functions.
- Do not use an `<a>` element to navigate to `/`; use `<Link />` from `next/link` instead.
- Use relative imports for local modules; use `@/` aliases across module boundaries (avoid deep `../../..`).
- Use loading skeletons when appropriate.

### UI

**Ensure every new UI component is modern, visually refined, accessible, and responsive by default.**

- Use contemporary visual patterns: clean typography, generous spacing, rounded corners, subtle elevation, cohesive color usage.
- Prefer design-system primitives (shadcn/ui) over ad-hoc styles.
- Mobile-first layouts, fluid breakpoints, no overflow.
- Accessibility: semantic HTML, keyboard navigation, visible focus, sufficient contrast.
- Provide clear interaction states (hover/focus/active/disabled/loading) with subtle motion.

### Animations

**Apply meaningful, non-intrusive animations that enhance clarity and feedback. Respect reduced-motion preferences.**

- Use animation to communicate state change or interaction feedback.
- Keep motion subtle and brief (≈120–240 ms micro-interactions, ≤300 ms transitions).
- Prefer opacity/transform/color transitions; avoid layout thrash.
- Ensure animations do not block interaction or readability.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
