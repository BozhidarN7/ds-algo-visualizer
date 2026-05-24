# ds-algo-visualizer

A Next.js + TypeScript data structures and algorithms visualizer for exploring concepts like BSTs, BFS, DFS, and Merge Sort through interactive UI and step-by-step playback.

## Getting started

This project is designed to run locally with standard Node.js tooling and npm.

### Prerequisites

- **Node.js**: Use the version defined in [`.nvmrc`](./.nvmrc) if you manage versions with `nvm` or a similar tool.
- **npm**: Install dependencies with the npm version that ships with your Node.js installation.
- **Git**: Required to clone the repository.

If you use `nvm`, you can switch to the recommended Node version with:

```bash
nvm install
nvm use
```

### Clone the repository

```bash
git clone https://github.com/BozhidarN7/ds-algo-visualizer.git
cd ds-algo-visualizer
```

### Install dependencies

```bash
npm install
```

This project currently does not require a local `.env` file for the default development workflow. If environment variables are added later, document them in this README and provide an example file such as `.env.local.example`.

### Run the development server

```bash
npm run dev
```

The app starts a Next.js development server. Open the local URL shown in the terminal, then verify that:

- the homepage loads without errors
- the visualizer sections render correctly
- navigation between pages/components works as expected

### Build for production

```bash
npm run build
```

A successful build confirms the app can be compiled for production.

### Start the production server

After building, you can run the production server locally with:

```bash
npm run start
```

### Optional checks

Run these commands before opening a pull request:

```bash
npm run lint
npm run typecheck
npm test
```

### Troubleshooting

- If dependencies fail to install, confirm that your Node.js version matches `.nvmrc`.
- If the dev server does not start, make sure no other process is using the configured port.
- If the production build fails, check the terminal output for TypeScript or React component errors.

## Project overview

This repository contains visualizers and supporting UI for algorithms including:

- Binary Search Tree (BST)
- Breadth-First Search (BFS)
- Depth-First Search (DFS)
- Merge Sort

The app focuses on helping users understand how each algorithm progresses step by step.

## Available scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checking
- `npm test` — run the Vitest test suite
