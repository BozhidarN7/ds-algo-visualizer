# ds-algo-visualizer

A Next.js-based data structures and algorithms visualizer built with React, TypeScript, and modern UI tooling.

## Getting started

Install dependencies and run the app locally:

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — build the production app
- `npm start` — run the production server
- `npm run lint` — run ESLint
- `npm test` — run the test suite with Vitest
- `npm run typecheck` — run the TypeScript compiler without emitting files

## Documentation

- [Visualization data flow](docs/visualization-data-flow.md) — overview of how algorithm input moves through helper functions into renderable nodes, edges, and view state

## Project overview

This repository focuses on interactive visualizations for algorithms such as BFS, DFS, merge sort, and BST operations. The code is organized so that algorithm logic, data transformation, and rendering responsibilities stay separated where possible.
