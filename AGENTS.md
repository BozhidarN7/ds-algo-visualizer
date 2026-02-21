# Agent Instructions

## Project Context

- This repository is Next.js web app.
- The project goal is a data structures and algorithms visualizer focused on interactive, learner-friendly experiences (graphs, trees, etc.).

## Documentation Update Requirement

- Regularly update `docs/Project-Assignment.md` when appropriate, especially after implementing features, modules, or significant changes.
- Fill `docs/Project-Assignment.md` out exactly as described in that document.
- Ensure the document reflects the current architecture, development process, challenges, tool usage, and evidence of working features.

## Documentation Tooling Requirement

- Always use Context7 MCP when I need library/API documentation, code generation, setup, or configuration steps without me having to explicitly ask.
- When finish implementing a plan from `/plans/` mark it as completed
- Do not implement plans from `/plans/` marked as completed like that **Status:** Completed ✅

## Dependency Management

- When adding new packages always install latest versions.

## Coding Conventions

- In JavaScript/TypeScript, always wrap single-line conditionals/loops in block braces. Example:
  - Wrong: `if (condition) doSomething();`
  - Correct:
    ```
    if (condition) {
      doSomething();
    }
    ```
- Use kebab-case for general file names.
- Use PascalCase for React component file names.
- Place each component in its own folder; name the folder and component the same in PascalCase.
- Prefer local scoping: component-specific utils, hooks, etc. should live inside the component folder (e.g., `ComponentName/utils`, `ComponentName/hooks`).
- Use barrel files to export components and their related utils/hooks/etc. For a component `MyComponent`, include `MyComponent/index.ts` that exports the component and related modules.
- Prefer default exports.
- Use function declarations when creating functions.
- Do not use an `<a>` element to navigate to `/`. Use `<Link />` from `next/link` instead.
- Use relative imports for local modules; use path aliases across module boundaries.
  - Use ./ or ../ when importing files within the same folder or closely related feature/module.
  - Use configured path aliases (e.g., @/...) when importing across features, layers, or packages.
  - Avoid deep relative paths (../../..). If traversal exceeds one level, prefer an alias.
  - Do not use aliases to reach private internals of another module/package—import via its public API.
- Use loading skeletons when appropriate

### Animations

**Apply meaningful, non-intrusive animations that enhance clarity and feedback. Respect reduced-motion preferences.**

- Use animation only to communicate state change, hierarchy, or interaction feedback (e.g., hover, focus, expand/collapse, loading, transitions).
- Avoid decorative or continuous motion that does not convey information or aid orientation.
- Keep motion subtle and brief (≈120–240 ms for micro-interactions, ≤300 ms for transitions).
- Prefer opacity, transform, and color transitions; avoid layout-thrashing properties (top/left/width/height).
- Ensure animations do not block interaction or delay content readability.
- Always respect `p

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
