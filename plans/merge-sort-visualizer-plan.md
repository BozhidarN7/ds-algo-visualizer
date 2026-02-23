# Merge Sort Visualizer Implementation Plan

## Overview

Implement a full-featured Merge Sort visualizer following the established architecture patterns from BFS and BST visualizers. The visualizer will include:

- Array input controls
- Presets with different array sizes
- Code editor with Monaco
- Step-by-step playback with animations
- Learn More panel

## Architecture Pattern

The implementation follows the same pattern as existing visualizers:

```mermaid
graph TB
    subgraph "Page Layer"
        A[app/sorting/merge-sort/page.tsx]
    end

    subgraph "Visualizer Component"
        B[MergeSortVisualizer]
        C[VisualizerLayout]
    end

    subgraph "Panels"
        D[buildMergeSortPanels]
        E[MergeSortCanvas]
    end

    subgraph "Data & Algorithms"
        F[data/sorting/merge-sort]
        G[algorithms/sorting/merge-sort]
    end

    subgraph "Code Runner"
        H[MergeSortCodeEditor]
        I[utils/runner.ts]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    D --> H
    B --> F
    B --> G
    H --> I
```

## Implementation Steps

### Step 1: Create Data Structure (TypeScript)

**File:** `data-structures/sorting/merge-sort/merge-sort.types.ts`

Define types for:

- `MergeSortEvent` - Event types: 'split', 'merge', 'compare', 'sorted'
- `MergeSortState` - Array state at each step
- Helper function: `createEvent(type, leftIdx, rightIdx, array, meta)`

### Step 2: Create Animation Events

**File:** `data-structures/sorting/merge-sort/merge-sort.animations.ts`

Export `createEvent` function that generates events with:

- Event type: 'split' | 'merge' | 'compare' | 'sorted'
- Indices for highlighting (left, right, mid)
- Current array state snapshot
- Meta info (message, values being compared)

### Step 3: Create Index Export

**File:** `data-structures/sorting/merge-sort/index.ts`

Export types and createEvent function.

### Step 4: Create Algorithm Implementation

**File:** `algorithms/sorting/merge-sort/merge-sort.ts`

Implement `mergeSort` function that:

- Takes array of numbers
- Returns `{ events: MergeSortEvent[], result: number[] }`
- Emits events at each: split, compare, merge, and completion

### Step 5: Create Algorithm Index

**File:** `algorithms/sorting/merge-sort/index.ts`

Export the mergeSort function.

### Step 6: Create Canvas Component

**File:** `components/MergeSortVisualizer/MergeSortCanvas.tsx`

Visualize the sorting process:

- Render array as vertical bars (height = value)
- Color coding:
  - Default: Primary color
  - Comparing: Yellow highlight
  - Merging: Blue highlight
  - Sorted: Green highlight
- Show indices below bars
- Animate bar movements during merge

### Step 7: Create Helper Hooks

**File:** `components/MergeSortVisualizer/utils/merge-sort-helpers.ts`

- `parseArrayInput(value: string): number[]` - Parse comma-separated input
- `useEventPlayback` - Same pattern as BFS/BST
- `generateRandomArray(length: number): number[]` - For presets

### Step 8: Create Layout Utils

**File:** `components/MergeSortVisualizer/utils/merge-sort-layout.ts`

- Calculate bar positions based on array length
- Define default panel layout (reusing pattern)

### Step 9: Create Panel Builder

**File:** `components/MergeSortVisualizer/utils/merge-sort-panels.tsx`

Build panel configuration:

- **Controls Panel:**
  - Array input (text field for comma-separated numbers)
  - Generate random button
  - Run Sort button
  - Speed slider
  - Play/Pause/Step/Reset buttons
- **Editor Panel:** Monaco code editor
- **Canvas Panel:** MergeSortCanvas with array visualization
- **Learn More Panel:** Info about merge sort

### Step 10: Create Code Editor Runner

**File:** `components/MergeSortCodeEditor/utils/runner.ts`

Similar to BFS/BST runners:

- Accept user code with helpers injected
- Validate run() function exists and returns events
- Return parsed events or error

### Step 11: Create Code Editor Component

**File:** `components/MergeSortCodeEditor/MergeSortCodeEditor.tsx`

Reuse existing EditorPanel pattern.

### Step 12: Create Main Visualizer Component

**File:** `components/MergeSortVisualizer/MergeSortVisualizer.tsx`

Main component that:

- Manages state (array, events, speed, etc.)
- Handles preset selection
- Integrates all panels via VisualizerLayout
- Includes onboarding tour support
- Handles code execution

### Step 13: Create Code Presets Data

**File:** `data/merge-sort-code.ts`

Full source code for merge sort that users can run:

- Type definitions
- Event creation helpers
- Merge sort implementation
- Preset arrays

### Step 14: Update Explore Catalog

**File:** `data/explore-catalog.ts`

Update Merge Sort entry:

- Change status from 'coming-soon' to 'live'
- Add learnMore content
- Add presets (3-4 different array sizes)

### Step 15: Create Page Route

**File:** `app/sorting/merge-sort/page.tsx`

Page component that:

- Fetches catalog entry for merge sort
- Renders VisualizerHeader + MergeSortVisualizer
- Passes learnMore and presets as props

### Step 16: Create Barrel Exports

**Files:**

- `components/MergeSortVisualizer/index.ts`
- `components/MergeSortCodeEditor/index.ts`

### Step 17: Add Onboarding Tour (Optional)

**File:** `data/visualizer-onboarding.ts`

Add steps for merge sort visualizer:

- Introduce array visualization
- Explain split/merge phases
- Show how to use playback controls

## Event Types for Merge Sort

| Event Type | Description               | Visual Indicator               |
| ---------- | ------------------------- | ------------------------------ |
| `split`    | Array divided into halves | Highlight left/right subarrays |
| `compare`  | Comparing two elements    | Yellow highlight on both       |
| `merge`    | Merging sorted subarrays  | Blue highlight, show result    |
| `sorted`   | Entire array sorted       | Green highlight all            |

## File Structure Summary

```
data-structures/sorting/merge-sort/
├── index.ts
├── merge-sort.types.ts
└── merge-sort.animations.ts

algorithms/sorting/merge-sort/
├── index.ts
└── merge-sort.ts

components/MergeSortVisualizer/
├── index.ts
├── MergeSortVisualizer.tsx
├── MergeSortCanvas.tsx
└── utils/
    ├── merge-sort-helpers.ts
    ├── merge-sort-layout.ts
    └── merge-sort-panels.tsx

components/MergeSortCodeEditor/
├── index.ts
├── MergeSortCodeEditor.tsx
└── utils/
    └── runner.ts

data/
└── merge-sort-code.ts

app/sorting/merge-sort/
└── page.tsx
```

## Preset Ideas

1. **Small** - `[5, 3, 8, 1, 2]` (5 elements)
2. **Medium** - `[12, 7, 18, 5, 15, 1, 3, 9]` (8 elements)
3. **Reversed** - `[9, 7, 5, 3, 1]` (worst case scenario)
4. **Nearly Sorted** - `[1, 3, 2, 5, 4, 7, 6, 9, 8]` (few swaps needed)

## Key Considerations

- Canvas should handle variable array sizes (scale bars proportionally)
- Playback speed should be adjustable (200ms - 1200ms)
- Code editor should inject helpers: `createEvent`, `mergeSort`
- Events should track array state at each step for accurate playback
- Use consistent styling with existing visualizers

## Complexity Reference

- Time: O(n log n) - Always
- Space: O(n) - For temporary arrays
- Stable sort: Yes

## Dependencies

No new packages needed - all dependencies already in project:

- react-grid-layout (panels)
- reactflow (canvas - or custom SVG)
- Monaco editor (code editor)
- driver.js (onboarding)
