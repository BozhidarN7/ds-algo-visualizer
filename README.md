# DS/Algo Visualizer

A Next.js + React app for learning data structures and algorithms through interactive visualizations, code walkthroughs, and guided demos.

## Demo fixtures

The app now includes reusable demo fixtures under `data/demo-fixtures.ts` for core visualizations such as stack, queue, linked list, and tree traversal examples. These fixtures provide:

- canonical step sequences
- step labels and annotations
- predictable replayable states for demos

When adding a new visualization demo, prefer extending the shared fixture format instead of hand-crafting ad hoc step data in the component.
