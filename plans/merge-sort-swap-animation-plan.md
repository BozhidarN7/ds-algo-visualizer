# Merge Sort Swapping Animation Implementation Plan

## Objective

Implement node movement animations for the merge sort visualizer so that bars physically swap positions when elements change locations during the sorting algorithm execution.

## Current State

The merge sort visualizer currently renders bars using array index as the React key:

- When values change, bars just update their height in place
- No physical movement or position animation occurs
- Color changes indicate operations but positions remain static

## Proposed Architecture

```mermaid
graph TB
    subgraph "Data Layer"
        A[merge-sort.types.ts]
        B[merge-sort.animations.ts]
        C[merge-sort.ts algorithm]
    end

    subgraph "Component Layer"
        D[MergeSortVisualizer.tsx]
        E[MergeSortCanvas.tsx]
    end

    subgraph "Animation"
        F[Framer Motion]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
```

## Implementation Steps

### Step 1: Install Animation Library

Install Framer Motion for React-native layout animations:

```bash
npm install framer-motion
```

### Step 2: Update Event Types

**File:** `data-structures/sorting/merge-sort/merge-sort.types.ts`

Add swap tracking to the event type:

```typescript
export type MergeSortEventType = 'split' | 'compare' | 'merge' | 'sorted' | 'swap';

export type MergeSortEvent = {
  type: MergeSortEventType;
  array: number[];
  leftIndex: number | null;
  rightIndex: number | null;
  midIndex: number | null;
  // NEW: Track which elements moved where
  swapFromIndex?: number | null;
  swapToIndex?: number | null;
  // NEW: Track element identity for animation
  elementIds?: number[];
  meta?: Record<string, string | number | boolean>;
};
```

### Step 3: Update Event Creation

**File:** `data-structures/sorting/merge-sort/merge-sort.animations.ts`

Add swap event creation:

```typescript
export function createSwapEvent(
  array: number[],
  fromIndex: number,
  toIndex: number,
  elementIds: number[]
): MergeSortEvent {
  return {
    type: 'swap',
    array: [...array],
    leftIndex: fromIndex,
    rightIndex: toIndex,
    midIndex: null,
    swapFromIndex: fromIndex,
    swapToIndex: toIndex,
    elementIds,
  };
}
```

### Step 4: Modify Algorithm to Emit Swap Events

**File:** `algorithms/sorting/merge-sort/merge-sort.ts`

Track element IDs throughout the algorithm and emit swap events when positions change:

- Assign unique IDs to each element at the start
- Track ID positions as elements move
- Emit swap events with from/to indices when elements change positions

### Step 5: Refactor Canvas Component

**File:** `components/MergeSortVisualizer/MergeSortCanvas.tsx`

Key changes needed:

1. Accept `elementIds` from events to track element identity
2. Use absolute positioning based on array index
3. Use element ID as React key (not array index)
4. Wrap bars in Framer Motion `<motion.div>` with:
   - `layout` prop for automatic position animation
   - Or manual `animate` prop with x/y coordinates

Example structure:

```tsx
return (
  <div className="relative h-full w-full">
    {bars.map((bar) => (
      <motion.div
        key={bar.elementId} // Use unique ID, not index
        layout // Enable automatic layout animations
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute bottom-0"
        style={{
          left: `${bar.index * barWidth}%`,
          width: `${barWidth}%`,
        }}
      >
        {/* Bar content */}
      </motion.div>
    ))}
  </div>
);
```

### Step 6: Update Visualizer Component

**File:** `components/MergeSortVisualizer/MergeSortVisualizer.tsx`

- Pass element IDs through to canvas
- Ensure events include element ID tracking

## Key Design Decisions

### Why Framer Motion?

- Native React integration
- `layout` prop handles position changes automatically
- Smooth spring-based animations
- Respects `prefers-reduced-motion`

### Why Element IDs?

- React needs stable identity to animate positions
- Array index changes as elements are sorted
- Unique IDs allow tracking "this specific bar" across re-renders

### Animation Timing

- Use spring physics (stiffness: 300, damping: 30)
- Duration: ~200-300ms per swap
- Coordinate with playback speed slider

## Alternative Approaches Considered

1. **CSS Transitions Only**: Simpler but less control over complex movements
2. **React Transition Group**: Good for enter/exit, less for position changes
3. **ReactFlow**: Overkill for 1D array visualization
4. **Manual CSS transforms**: More code, less declarative

Framer Motion with `layout` prop is the most declarative and minimal code approach.

## Files to Modify

| File                                                          | Changes                         |
| ------------------------------------------------------------- | ------------------------------- |
| `package.json`                                                | Add framer-motion               |
| `data-structures/sorting/merge-sort/merge-sort.types.ts`      | Add swap event type, elementIds |
| `data-structures/sorting/merge-sort/merge-sort.animations.ts` | Add createSwapEvent             |
| `algorithms/sorting/merge-sort/merge-sort.ts`                 | Emit swap events, track IDs     |
| `components/MergeSortVisualizer/MergeSortCanvas.tsx`          | Framer Motion positioning       |
| `components/MergeSortVisualizer/MergeSortVisualizer.tsx`      | Pass element IDs                |

## Testing Checklist

- [ ] Small array (5 elements) swaps animate correctly
- [ ] Medium array (8 elements) handles multiple simultaneous animations
- [ ] Speed slider affects animation duration
- [ ] Play/Pause works during animations
- [ ] Reset returns to initial state
- [ ] Reduced motion preference is respected
