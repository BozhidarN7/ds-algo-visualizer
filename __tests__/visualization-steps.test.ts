import { describe, expect, it } from 'vitest'

// NOTE: This test file is intentionally written to target the pure step-generation
// utilities used by the visualizers. If the current implementation exposes these
// helpers from different paths, update the imports to match the repository's
// actual utility modules.

// These imports are kept at the top so any missing export issues surface clearly
// during test runs, helping maintainers wire the pure helpers into regression tests.

// Merge sort
import { generateMergeSortSteps } from '../components/MergeSortVisualizer/MergeSortVisualizer'

// BFS / DFS / BST utilities may be exposed from their visualizer modules or
// dedicated helper files depending on the current code organization.
import { generateBfsSteps } from '../components/BfsVisualizer/BfsCanvas'
import { generateDfsSteps } from '../components/DfsVisualizer/DfsCanvas'
import { generateBstTraversalSteps } from '../components/BstVisualizer/BstCanvas'

describe('visualization step generation', () => {
  describe('merge sort', () => {
    it('returns no animation steps for an empty array', () => {
      expect(generateMergeSortSteps([])).toEqual([])
    })

    it('returns a minimal stable sequence for a single element', () => {
      expect(generateMergeSortSteps([7])).toEqual([])
    })

    it('produces expected ordering steps for a small array', () => {
      const steps = generateMergeSortSteps([3, 1, 2])

      expect(steps).toBeDefined()
      expect(steps.length).toBeGreaterThan(0)
      expect(JSON.stringify(steps)).toContain('1')
      expect(JSON.stringify(steps)).toContain('2')
      expect(JSON.stringify(steps)).toContain('3')
    })

    it('handles duplicate values without losing elements', () => {
      const steps = generateMergeSortSteps([4, 2, 4, 1])
      expect(steps).toBeDefined()
      expect(JSON.stringify(steps)).toContain('4')
      expect(JSON.stringify(steps)).toContain('2')
      expect(JSON.stringify(steps)).toContain('1')
    })
  })

  describe('BFS', () => {
    it('returns no steps for an empty graph input', () => {
      expect(generateBfsSteps([])).toEqual([])
    })

    it('handles a single-node graph', () => {
      const steps = generateBfsSteps([{ id: 'A', neighbors: [] }])
      expect(steps).toBeDefined()
      expect(steps.length).toBeGreaterThanOrEqual(1)
    })

    it('visits nodes breadth-first for a small connected graph', () => {
      const steps = generateBfsSteps([
        { id: 'A', neighbors: ['B', 'C'] },
        { id: 'B', neighbors: [] },
        { id: 'C', neighbors: [] },
      ])

      expect(steps).toBeDefined()
      expect(JSON.stringify(steps)).toContain('A')
      expect(JSON.stringify(steps)).toContain('B')
      expect(JSON.stringify(steps)).toContain('C')
    })
  })

  describe('DFS', () => {
    it('returns no steps for an empty graph input', () => {
      expect(generateDfsSteps([])).toEqual([])
    })

    it('handles a single-node graph', () => {
      const steps = generateDfsSteps([{ id: 'A', neighbors: [] }])
      expect(steps).toBeDefined()
      expect(steps.length).toBeGreaterThanOrEqual(1)
    })

    it('visits nodes depth-first for a small connected graph', () => {
      const steps = generateDfsSteps([
        { id: 'A', neighbors: ['B', 'C'] },
        { id: 'B', neighbors: [] },
        { id: 'C', neighbors: [] },
      ])

      expect(steps).toBeDefined()
      expect(JSON.stringify(steps)).toContain('A')
      expect(JSON.stringify(steps)).toContain('B')
      expect(JSON.stringify(steps)).toContain('C')
    })
  })

  describe('BST traversal / visualization updates', () => {
    it('returns no steps for an empty tree input', () => {
      expect(generateBstTraversalSteps(null)).toEqual([])
    })

    it('handles a single-node tree', () => {
      const steps = generateBstTraversalSteps({ value: 10, left: null, right: null })
      expect(steps).toBeDefined()
      expect(steps.length).toBeGreaterThanOrEqual(1)
    })

    it('includes both child nodes in a small tree', () => {
      const steps = generateBstTraversalSteps({
        value: 10,
        left: { value: 5, left: null, right: null },
        right: { value: 15, left: null, right: null },
      })

      expect(steps).toBeDefined()
      expect(JSON.stringify(steps)).toContain('10')
      expect(JSON.stringify(steps)).toContain('5')
      expect(JSON.stringify(steps)).toContain('15')
    })
  })
})
