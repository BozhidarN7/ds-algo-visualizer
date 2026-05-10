# DS Algo Visualizer

An interactive educational platform for learning and visualizing data structures and algorithms. Built with Next.js, it features interactive visualizers for various algorithms including Binary Search Trees, BFS, DFS, and Merge Sort.

![ezgif-60a930f9266e75ce](https://github.com/user-attachments/assets/d1403ddc-6f5f-4d3c-9737-2531175036aa)

## Features

- **Interactive Visualizations** - Step through algorithms at your own pace
- **Code Editor** - Explore and modify algorithm implementations
- **Onboarding Tours** - Guided introductions to each visualizer
- **Theme Support** - Light and dark mode support
- **Responsive Layout** - Works across desktop and mobile screens

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Visualizers

- **BST** - Binary Search Tree operations and traversal
- **BFS** - Breadth-First Search traversal
- **DFS** - Depth-First Search traversal
- **Merge Sort** - Sorting algorithm visualization

Visit `/explore` to see all available visualizers.

## Linting

The project uses a focused ESLint rule set for React UI code.

### What it checks

- Unused imports and variables
- Hook dependency issues in React components
- Safer hook usage patterns for common frontend mistakes
- General TypeScript-aware code quality issues that help catch regressions early

### Why it is conservative

The rules are tuned for the existing Next.js/React codebase so they provide helpful feedback without becoming noisy or blocking common UI patterns.

### Helpful commands

```bash
npm run lint
npm run typecheck
npm test
```

## Project Structure

- `app/` - Next.js app router pages and layout
- `components/` - Reusable UI and visualizer components
- `data/` - Algorithm code and onboarding content
- `lib/` - Shared utility helpers
- `__tests__/` - Vitest tests

## Contributing

Please keep changes focused and prefer small, reviewable updates. Run lint and tests before opening a PR.
