# ds-algo-visualizer

A Next.js + React application for exploring data structures and algorithms through interactive visualizations.

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Start the development server

```bash
npm run dev
```

The app runs with local HTTPS enabled via `next dev --experimental-https`.

### 3) Open the app

Visit the local URL shown in the terminal, then choose a visualization from the home page or navigation.

## First-time user onboarding

If you are opening the app for the first time, follow this short path:

1. **Start on the home page**
   - Look for the main visualizer cards or catalog area.
   - This is the quickest place to launch a demo.

2. **Pick one algorithm to explore**
   - Try a simple visualizer first, such as BFS, DFS, merge sort, or BST.
   - These are good entry points because they show the app’s core interaction model.

3. **Use the visualizer controls**
   - **Play / pause**: start or stop the animation.
   - **Step controls**: move through the algorithm one action at a time.
   - **Reset**: return to the initial state if you want to restart.
   - **Input controls**: adjust sample data or parameters before running the visualization.

4. **Read the code panel or explanation panel**
   - Many pages include an editor or code view alongside the animation.
   - Use it to connect the visual steps with the underlying algorithm.

5. **Experiment with a small change**
   - Modify one value, rerun the visualization, and observe how the output changes.
   - This is the fastest way to understand what each control does.

## Main areas of the UI

- **Navigation / catalog**: helps you move between available visualizations.
- **Visualizer canvas**: shows the algorithm state as it changes over time.
- **Control panel**: contains playback, reset, and configuration controls.
- **Code or explanation panel**: provides the algorithm implementation or guidance.
- **Theme toggle**: switches between light and dark modes if available.

## Common pitfalls

- **Nothing happens when you click play**: make sure the visualization has valid input or that the current state has been initialized.
- **The page looks stale after a change**: use reset, then run the visualization again.
- **Build or dev server fails to start**: confirm you installed dependencies with `npm install` and are using a compatible Node version.
- **HTTPS/browser warnings in local development**: this project uses experimental HTTPS locally, so your browser may show a certificate prompt the first time.

## Helpful scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm test
```

## Notes

This repository is focused on interactive learning. For the quickest first success, open the app, choose one visualizer, and run it with the default input before trying to customize anything.
