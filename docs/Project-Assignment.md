**AI for Developers – January 2026\
Individual Project Assignment**
==================================

# Project Update Log

- 2026-02-22: Enabled full-edge and corner resizing for all BST workspace panels on desktop breakpoints by wiring `resizeHandles` and breakpoint-aware resizing into [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1). Added global resize-handle styling in [`app/globals.css`](app/globals.css:1) so handles are visible on hover/focus, while small screens keep resizing disabled.
- 2026-02-22: Started consolidating visualizer panels into shared, config-driven components to speed up new algorithm pages. Added reusable panels in [`components/VisualizerPanels`](components/VisualizerPanels/index.ts:1) including a schema-driven controls panel, shared canvas wrapper, and shared editor/learn-more panels, and refactored BFS/BST panel builders to generate a shared `PanelConfig` in [`components/BfsVisualizer/utils/bfs-panels.tsx`](components/BfsVisualizer/utils/bfs-panels.tsx:1) and [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1).
- 2026-02-22: Added a BFS visualizer experience that mirrors the BST layout with draggable/resizable panels, code editor, presets, and onboarding. Implemented the new route in [`app/bfs/page.tsx`](app/bfs/page.tsx:1), built graph BFS data + traversal helpers in [`data-structures/graphs/bfs/index.ts`](data-structures/graphs/bfs/index.ts:1) and [`algorithms/graphs/bfs/bfs.traversal.ts`](algorithms/graphs/bfs/bfs.traversal.ts:1), added BFS visualizer UI in [`components/BfsVisualizer/BfsVisualizer.tsx`](components/BfsVisualizer/BfsVisualizer.tsx:1) with panels in [`components/BfsVisualizer/utils/bfs-panels.tsx`](components/BfsVisualizer/utils/bfs-panels.tsx:1), and wired presets/learn-more/onboarding updates in [`data/explore-catalog.ts`](data/explore-catalog.ts:1) and [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts:1).
- 2026-02-22: Replaced the fixed BST layout with a draggable, resizable workspace using react-grid-layout. The new layout wrapper lives in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1), panel definitions moved to [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1), and helpers were extracted into [`components/BstVisualizer/utils/bst-helpers.ts`](components/BstVisualizer/utils/bst-helpers.ts:1). The BST page now uses the workspace in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1) with localStorage persistence under `bst-layout-v1`.
- 2026-02-22: Added layout guardrails for the BST workspace by enforcing per-panel minimum sizes and bounded drag/resize behavior in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1), plus panel-specific min sizes in [`components/BstVisualizer/utils/bst-panels.tsx`](components/BstVisualizer/utils/bst-panels.tsx:1) to keep the canvas dominant and prevent unusable layouts.
- 2026-02-22: Added a Monaco-powered code editor to the BST visualizer with client-side execution, preset-linked starter code, and error-aware playback. The editor and runner live in [`components/BstCodeEditor/BstCodeEditor.tsx`](components/BstCodeEditor/BstCodeEditor.tsx:1) and [`components/BstCodeEditor/utils/runner.ts`](components/BstCodeEditor/utils/runner.ts:1), while the split layout and error overlay are wired in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1) and [`components/BstVisualizer/BstCanvas.tsx`](components/BstVisualizer/BstCanvas.tsx:1).
- 2026-02-22: Implemented visualizer onboarding with Driver.js using a shared tour registry in [`data/visualizer-onboarding.ts`](data/visualizer-onboarding.ts:1), auto-started per-route tours in [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1), and added `data-tour` anchors to layout/panels in [`components/VisualizerLayout/VisualizerLayout.tsx`](components/VisualizerLayout/VisualizerLayout.tsx:1), [`components/BstVisualizer/BstControls.tsx`](components/BstVisualizer/BstControls.tsx:1), [`components/BstVisualizer/BstCanvas.tsx`](components/BstVisualizer/BstCanvas.tsx:1), [`components/BstVisualizer/BstLearnMorePanel.tsx`](components/BstVisualizer/BstLearnMorePanel.tsx:1), and [`components/BstCodeEditor/BstCodeEditor.tsx`](components/BstCodeEditor/BstCodeEditor.tsx:1).
- 2026-02-22: Added page-level theme toggles across the explore and visualizer headers by wiring [`components/ThemeToggle/ThemeToggle.tsx`](components/ThemeToggle/ThemeToggle.tsx:1) into [`components/VisualizerHeader/VisualizerHeader.tsx`](components/VisualizerHeader/VisualizerHeader.tsx:1) and the explore page header in [`app/explore/page.tsx`](app/explore/page.tsx:1) for consistent access to light/dark modes.
- 2026-02-22: Revised the BST learn-more layout to a bottom tabbed panel under the canvas for better readability and future resizable editor space. The panel and preset loader now live in [`components/BstVisualizer/BstLearnMorePanel.tsx`](components/BstVisualizer/BstLearnMorePanel.tsx:1), while catalog data continues to live in [`data/explore-catalog.ts`](data/explore-catalog.ts).
- 2026-02-22: Improved the landing page preview experience with richer visual mockups in [`components/HomePreview/HomePreview.tsx`](components/HomePreview/HomePreview.tsx:1), added a theme provider in [`components/ThemeProvider/ThemeProvider.tsx`](components/ThemeProvider/ThemeProvider.tsx:1) + toggle control in [`components/ThemeToggle/ThemeToggle.tsx`](components/ThemeToggle/ThemeToggle.tsx:1), and refined hero/feature card interactions in [`app/page.tsx`](app/page.tsx:1).
- 2026-02-22: Completed BST visualization flow. Wired a dedicated route at [`app/bst/page.tsx`](app/bst/page.tsx) to render the visualizer, upgraded the canvas to React Flow in [`components/BstVisualizer/BstCanvas.tsx`](components/BstVisualizer/BstCanvas.tsx:1) for pan/zoom, and confirmed BST operations + traversal event playback through [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx:1).
- 2026-02-22: Implemented navigation architecture with an `/explore` catalog powered by [`data/explore-catalog.ts`](data/explore-catalog.ts), added catalog UI in [`components/ExploreCatalog/ExploreCatalog.tsx`](components/ExploreCatalog/ExploreCatalog.tsx), and introduced a reusable visualizer header in [`components/VisualizerHeader/VisualizerHeader.tsx`](components/VisualizerHeader/VisualizerHeader.tsx). Updated landing CTAs in [`app/page.tsx`](app/page.tsx) to route into `/explore`, created the catalog page in [`app/explore/page.tsx`](app/explore/page.tsx), and added persistent navigation to [`app/bst/page.tsx`](app/bst/page.tsx).
- 2026-02-21: Built a new landing page for the data structures & algorithms visualizer in [`app/page.tsx`](app/page.tsx) using shadcn/ui (Button/Card/Accordion/Tabs) and Tailwind. Added hero, feature grid, interactive preview, testimonials, FAQ, and CTA sections with responsive layout and light/dark theme support.
- 2026-02-21: Standardized TypeScript path aliases across workspaces (root references + workspace-specific `paths`). Refactored imports to `@web/*` and `@algorithms/*` for consistent resolution. Typecheck verified locally (pnpm check-types).
- 2026-02-21: Implemented Post-MVP Phase 1 UI redesign foundation in `apps/web`: initialized shadcn/ui (New York style) with CSS-variable theming, introduced design tokens (surface/surface-2/text/muted/border/primary/destructive + success/warning), refactored app shell navigation (desktop + mobile sheet), migrated key surfaces (landing + hubs + visualizer panels) to shadcn primitives (Card/Button/Tabs/Slider/etc.), and added UX hygiene (Sonner toasts + destructive reset confirmation dialog). Typecheck verified locally (pnpm check-types).

# **Overview**

You will create a Google Drive Document describing a small software project that you built using GitHub Copilot, Claude Code, Augment Code, Cursor, or a combination of these tools.

# **Choose Your Own Project Topic**

Select any small software system (script, automation, API, mini-app, CLI tool, etc.).\
Describe the idea and the system requirements in **up to 1 page**.

# **System Architecture – Modules**

Use AI to break the system down into several **technological modules** (e.g., authentication, data processing, UI, database layer, automation step, testing layer, etc.).

For each module, you will describe your approach and how AI assisted you.

# **Development Process per Module**

For every module, include:

- **Approach & reasoning** – how you planned the solution
- **Step-by-step workflow** – what you asked the tool to generate or modify
- **Testing strategy** – how you validated correctness
- **AI tool choice** – which tool you used (Copilot, Claude Code, Augment, Cursor, etc.) and why
- Key prompts or interactions (2–3 examples are enough)

Keep the description for each module **up to half a page**.

# **Challenges & Tool Comparison**

A section where you explain:

- The **biggest challenges** you encountered
- Which tool helped you the most and **why**
- What you would improve if you continued working on the project

# **Working System Evidence**

Include at least two screenshots of the functioning system.

This can be the terminal, UI, logs, Postman result, or anything that proves the implementation works.

# **Repository**

Provide a link to your **GitHub repository** containing the source code.

# **Submission Format**

Link to Google Drive Document (make sure it is shared – anyone with the link can view)

Total size: typically 3-6 pages

![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.003.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.004.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.005.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.006.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.007.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.008.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.009.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.010.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.011.png)

![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.001.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.002.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.012.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.013.png)![](Aspose.Words.86e0e42b-7739-4e4c-86c3-a6391b693d19.014.png)
