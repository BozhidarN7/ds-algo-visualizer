# ds-algo-visualizer

A modern interactive visualization playground for learning and exploring data structures and algorithms. Built with **Next.js**, **React**, and **TypeScript**.

## Overview

This app includes interactive visualizers for:

- Binary Search Trees (BST)
- Breadth-First Search (BFS)
- Depth-First Search (DFS)
- Merge Sort

It also includes code editors, onboarding content, a visualizer catalog, and a responsive UI designed for experimentation and learning.

## Architecture guide

If you're looking for a deeper explanation of how the visualizers work internally, start with:

- [`docs/algorithm-visualizer-architecture.md`](docs/algorithm-visualizer-architecture.md)

That guide explains the end-to-end data flow from input parsing through algorithm step generation and UI rendering.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - start the production server
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript type checking
- `npm run test` - run the test suite

## Project structure

- `app/` - Next.js app routes and global layout/styles
- `components/` - visualizer components and shared UI
- `data/` - sample code snippets and onboarding/catalog content
- `docs/` - project documentation
- `plans/` - implementation planning notes
- `__tests__/` - automated tests

## Tests

The repository uses **Vitest** for unit and integration tests.

```bash
npm run test
```

## Notes

This repository also contains agent-oriented documentation under `.agents/`, but the main app code lives in the directories listed above.
