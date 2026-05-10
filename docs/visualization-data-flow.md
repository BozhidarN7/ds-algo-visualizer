# Visualization data flow

This document explains how data moves through the app’s visualization pipeline and how the main shared helpers fit together.

## High-level flow

Most visualizers follow the same pattern:

1. **Algorithm input**
   - A user selects an algorithm, enters values, or loads a sample dataset.
   - The visualizer receives a normalized input payload such as numbers, tree values, graph edges, or code-backed metadata.

2. **Intermediate transformation helpers**
   - Small helper functions convert raw input into visualization-friendly structures.
   - These helpers usually handle parsing, validation, normalization, sorting, grouping, or step generation.
   - The goal is to keep UI components focused on rendering and interaction rather than data shaping.

3. **Renderable state**
   - The transformed output becomes nodes, edges, bars, frames, steps, highlights, or other view state.
   - Canvas components and layout components consume this state to render the current visualization frame.

4. **UI updates**
   - Controls like play/pause, step navigation, and editor input update the active step or visualization state.
   - The render layer reads from that state and redraws the scene.

## Shared utility responsibilities

The codebase uses a few common kinds of helpers across visualizers:

### Data normalization helpers

These helpers take user input or fixture data and convert it into a predictable shape.

Typical responsibilities:
- trim and parse input
- validate ranges or required fields
- convert strings to numbers or structured objects
- remove invalid or duplicate values when appropriate

### Step generation helpers

These helpers build an ordered sequence of states that represent the algorithm over time.

Typical responsibilities:
- record comparisons, swaps, visits, or insertions
- capture intermediate snapshots
- annotate steps with active indices, colors, or labels
- return a replayable sequence for the player controls

### Visualization mapping helpers

These helpers convert algorithm state into UI-friendly structures.

Typical responsibilities:
- map tree nodes to positions or layout metadata
- map graph values to nodes and edges
- map arrays to bar heights and highlight states
- attach display metadata such as classes, colors, or motion hints

### Layout and presentation helpers

These helpers keep visual components consistent and reusable.

Typical responsibilities:
- determine sizing and spacing
- compute panel or canvas dimensions
- provide shared CSS class combinations
- keep responsiveness and visual density consistent across views

## Example transformation path

A typical merge sort flow looks like this:

1. The user enters a list of values in the code editor or input field.
2. A helper parses the values into a numeric array.
3. The algorithm logic generates a sequence of snapshots for each comparison and merge step.
4. Each snapshot is converted into renderable bar state, including the values, indices, and highlight information.
5. The canvas component reads the current step and draws the bars for that frame.
6. Playback controls advance the active step and trigger the next render.

In simplified form, the path looks like this:

`raw input -> parsed values -> algorithm steps -> render state -> canvas output`

## Practical guidance for contributors

When adding or modifying a visualizer, try to keep these boundaries clear:

- Put parsing and validation in helpers, not in JSX.
- Keep step generation deterministic so tests can assert on it.
- Convert algorithm state to render state in one place when possible.
- Let canvas or view components focus on drawing, animation, and interaction.

This separation makes the app easier to test, easier to reuse, and safer to refactor.
