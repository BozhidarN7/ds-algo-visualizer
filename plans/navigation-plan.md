# Navigation Plan (Landing ↔ /explore ↔ /bst)

**Status:** Completed ✅

## Goals

- Provide a scalable navigation pattern for many data structures and algorithms.
- Connect the landing page to a dedicated `/explore` catalog.
- Ensure visualizer pages (e.g., `/bst`) have clear return paths to `/explore` and `/`.

## Information Architecture (Static Config)

Create a catalog config that the `/explore` page consumes.

- Categories
  - **Trees**
    - BST → `/bst`
  - **Graphs**
    - BFS → `/graphs/bfs` (placeholder)
    - DFS → `/graphs/dfs` (placeholder)
  - **Sorting**
    - Merge Sort → `/sorting/merge-sort` (placeholder)
    - Quick Sort → `/sorting/quick-sort` (placeholder)

Each entry should include:

- `title`
- `description`
- `route`
- `status` (`live` | `coming-soon`)
- `tags` (optional: e.g., `tree`, `graph`, `sorting`)

Recommended location:

- `data/explore-catalog.ts` (or `lib/explore-catalog.ts`)

## Landing Page Updates

Update CTAs to drive users to `/explore`.

- Hero primary CTA → `/explore`
- Preview section button → `/explore`
- Final CTA button → `/explore`

Apply in [`app/page.tsx`](app/page.tsx).

## /explore Page Layout

Simple categorized list (no search or filters yet).

Structure:

- Page header with title + short description
- Section per category
- Card grid per category
  - Card shows title, short description, status badge, CTA button
  - CTA behavior:
    - `live` → link to route
    - `coming-soon` → disabled button + “Coming soon” label

Reusable UI:

- `ExploreCatalog` component folder
  - `ExploreCatalog/index.ts`
  - `ExploreCatalog/ExploreCatalog.tsx`
  - Optional local `utils/` for mapping data

## Visualizer Page Navigation

Add a lightweight persistent header on visualizer pages (e.g., `/bst`).

Header elements:

- Brand or title
- Link to `/` (Home)
- Link to `/explore` (Back to Explore)

Possible locations:

- Shared layout or header component used in pages like [`app/bst/page.tsx`](app/bst/page.tsx).

## Routing Conventions

- Data structure visualizers: `/bst`, `/avl`, `/heap`, etc.
- Graph algorithms: `/graphs/bfs`, `/graphs/dfs`
- Sorting algorithms: `/sorting/merge-sort`, `/sorting/quick-sort`

## Implementation Steps (Code Mode)

1. Add catalog config file (`data/explore-catalog.ts`).
2. Create `/explore` page in `app/explore/page.tsx`.
3. Build `ExploreCatalog` component to render categories/cards.
4. Update CTA links in [`app/page.tsx`](app/page.tsx) to `/explore`.
5. Add header navigation to visualizer pages like [`app/bst/page.tsx`](app/bst/page.tsx).
6. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation.

## Notes

- Keep the catalog data-driven to scale as more pages are added.
- Use path aliases for cross-module imports.
- Avoid `<a>` for internal routes; use `next/link`.
