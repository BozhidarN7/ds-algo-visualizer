# ds-algo-visualizer

A Next.js + React TypeScript web app for visualizing data structures and algorithms.

## Overview

This project provides interactive visualizations for common algorithms and data structures. It is built with:

- Next.js
- React 19
- TypeScript
- Vitest for tests
- ESLint for linting

## Local development setup

Follow these steps to run the project locally.

### 1) Prerequisites

Make sure you have:

- **Node.js** installed. The repository includes an `.nvmrc` file if you want to match the expected version with `nvm`.
- **npm** available in your environment.

### 2) Install dependencies

From the repository root, install packages with:

```bash
npm install
```

### 3) Environment variables

If the app requires local environment variables, create a `.env.local` file in the repository root.

Example:

```bash
cp .env.example .env.local
```

If no `.env.example` file exists, create `.env.local` manually and add the required values there.

> Note: Do not commit private secrets or machine-specific values.

### 4) Run the development server

Start the app in development mode with:

```bash
npm run dev
```

This starts the Next.js dev server. The project uses `--experimental-https` in the configured dev command, so the local server may run over HTTPS.

### 5) Build the app

Create a production build with:

```bash
npm run build
```

### 6) Run checks and tests

Use the following commands to validate changes locally:

```bash
npm run lint
npm run typecheck
npm test
```

- `npm run lint` runs ESLint across the project.
- `npm run typecheck` runs TypeScript type checking without emitting files.
- `npm test` runs the Vitest test suite.

## Common scripts

The main scripts exposed by `package.json` are:

- `npm run dev` — start the local development server
- `npm run build` — build the app for production
- `npm run start` — start the production server after building
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm test` — run tests with Vitest

## Contributing

When making changes, prefer small, focused updates and run the relevant checks before opening a pull request.

## License

This repository does not currently include a license file. Add one if needed before publishing or redistributing the project.
