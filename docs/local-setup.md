# Local setup guide

This repository is a Next.js + TypeScript application for visualizing data structures and algorithms.

## Prerequisites

- **Node.js:** use the version specified in [`.nvmrc`](../.nvmrc) if you manage Node with `nvm`.
- **npm:** the project includes a `package-lock.json`, so the canonical install command is `npm install`.
- A modern browser for running the visualizer locally.

## Install dependencies

From the repository root, run:

```bash
npm install
```

This installs the dependencies needed for development, testing, and building the app.

## Environment and configuration

For a typical local setup, no additional environment variables are required.

If you need to customize local behavior, check the following files first:

- `next.config.ts` for app/runtime configuration
- `components.json` for UI component conventions
- `app/` and `components/` for any feature-specific setup patterns

If a feature introduces environment variables in the future, document them in this file and keep them out of source control.

## Run the app in development mode

The main development script runs Next.js with HTTPS enabled:

```bash
npm run dev
```

This starts the app with `next dev --experimental-https`, which is useful for features that expect secure browser context behavior.

If you specifically need a standard non-HTTPS dev session for debugging, check the package scripts before changing anything locally.

## Verification commands

Use these commands before opening a pull request or handing off changes:

```bash
npm run lint
npm run typecheck
npm test
```

- `npm run lint` checks the codebase with ESLint.
- `npm run typecheck` runs TypeScript in `--noEmit` mode.
- `npm test` runs the Vitest suite.

## Helpful repo notes

- The app uses the Next.js App Router (`app/` directory).
- Tests live under `__tests__/` and are a good place to add coverage for onboarding or page-level behavior.
- There are planning notes in `plans/` that may provide additional context for major features.
- If you use an editor with TypeScript and ESLint support, enabling format-on-save and lint-on-save can make iterative work smoother.

## Suggested first run checklist

1. Install dependencies with `npm install`.
2. Start the app with `npm run dev`.
3. Confirm the main workflows in the browser.
4. Run `npm run lint`, `npm run typecheck`, and `npm test` before submitting changes.
