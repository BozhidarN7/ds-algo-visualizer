# Data Structures & Algorithms Visualizer

**Live Demo**: [https://ds-algo-visualizer-self.vercel.app/](https://ds-algo-visualizer-self.vercel.app/)

![ezgif-6b6529b2d416071b](https://github.com/user-attachments/assets/d545ea15-c386-4a32-aaad-a6d16cb13adb)

![ezgif-60a930f9266e75ce](https://github.com/user-attachments/assets/d1403ddc-6f5f-4d3c-9737-2531175036aa)

An interactive educational platform for learning and visualizing data structures and algorithms. Built with Next.js, it features interactive visualizers for various algorithms including Binary Search Trees, BFS, DFS, and Merge Sort.

## Features

- Interactive algorithm visualizations
- Step-by-step execution playback
- Code editor with syntax highlighting
- Guided onboarding tours
- Responsive design

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Visualizers

- **BST** - Binary Search Tree visualization
- **BFS** - Breadth-First Search traversal
- **DFS** - Depth-First Search traversal
- **Merge Sort** - Sorting algorithm visualization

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

Please keep changes focused and prefer small, reviewable updates. Run linting and tests before submitting changes.
