# ds-algo-visualizer

A Next.js-based data structures and algorithms visualizer with interactive canvases, code editors, onboarding flows, and reusable UI panels.

## Development

```bash
npm install
npm run dev
```

## Checks

- `npm run lint` runs ESLint with a focused React/TypeScript rule set.
- The lint setup catches unused imports/variables, warns on unsafe or incomplete React hook dependencies, and keeps common UI mistakes visible early.
- `npm run typecheck` runs TypeScript checks.
- `npm test` runs the Vitest suite.

## Notes on linting

The ESLint configuration is intentionally conservative for the frontend codebase:

- unused imports are treated as errors
- unused variables are reported with support for `_`-prefixed intentional placeholders
- React hook rules are enabled to catch invalid hook usage and missing dependencies
- a small TypeScript-aware rule set is enabled to keep feedback useful without being overly strict

These checks are meant to improve contributor feedback during development without changing runtime behavior.
