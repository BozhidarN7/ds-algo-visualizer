'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import type { MergeSortEvent } from '@/data-structures/sorting/merge-sort';

// Node configuration - matching BST/BFS visualizer style
const nodeRadius = 24;
const nodeSpacing = 70;

type MergeSortCanvasProps = {
  array: number[];
  currentEvent: MergeSortEvent | null;
  elementIds: number[];
};

const nodeColors = {
  default: 'bg-primary border-primary',
  comparing: 'bg-yellow-500 border-yellow-500',
  merging: 'bg-blue-500 border-blue-500',
  sorted: 'bg-green-500 border-green-500',
};

export default function MergeSortCanvas({ array, currentEvent, elementIds }: MergeSortCanvasProps) {
  // Use the array and elementIds from the current event, or fall back to props
  const displayArray = currentEvent?.array ?? array;
  const displayElementIds = currentEvent?.elementIds ?? elementIds;

  const nodes = useMemo(() => {
    return displayArray.map((value, index) => {
      let isComparing = false;
      let isMerging = false;
      let isSorted = false;

      if (currentEvent) {
        const { type, leftIndex, rightIndex } = currentEvent;

        if (type === 'sorted') {
          isSorted = true;
        } else if (type === 'compare') {
          if (leftIndex === index || rightIndex === index) {
            isComparing = true;
          }
        } else if (type === 'merge') {
          if (
            leftIndex !== null &&
            rightIndex !== null &&
            index >= leftIndex &&
            index <= rightIndex
          ) {
            isMerging = true;
          }
        } else if (type === 'split') {
          // Show split region subtly
        }
      }

      return {
        index,
        value,
        elementId: displayElementIds[index] ?? index,
        isComparing,
        isMerging,
        isSorted,
      };
    });
  }, [displayArray, currentEvent, displayElementIds]);

  // Calculate total width needed for all nodes
  const totalWidth = useMemo(() => {
    return nodes.length * nodeSpacing;
  }, [nodes.length]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-auto p-4">
      <div className="relative flex items-center" style={{ width: totalWidth, minWidth: '100%' }}>
        <AnimatePresence mode="popLayout">
          {nodes.map((node) => (
            <motion.div
              key={node.elementId}
              layout
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: node.index * nodeSpacing,
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
                mass: 1,
              }}
              className={`absolute flex items-center justify-center rounded-full border-2 text-xs font-semibold shadow-sm transition-colors duration-200 ${
                node.isSorted
                  ? nodeColors.sorted + ' text-white'
                  : node.isComparing
                    ? nodeColors.comparing + ' text-white'
                    : node.isMerging
                      ? nodeColors.merging + ' text-white'
                      : nodeColors.default + ' text-primary-foreground'
              }`}
              style={{
                width: nodeRadius * 2,
                height: nodeRadius * 2,
                left: 0,
              }}
            >
              {node.value}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
