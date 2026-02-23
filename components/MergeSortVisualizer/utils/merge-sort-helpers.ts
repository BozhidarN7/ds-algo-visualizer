import { useEffect, useState } from 'react';

import type { MergeSortEvent } from '@/data-structures/sorting/merge-sort';

export function parseArrayInput(value: string): number[] | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return null;
  }

  const numbers = trimmed.split(',').map((s) => Number(s.trim()));

  if (numbers.some((n) => Number.isNaN(n))) {
    return null;
  }

  return numbers;
}

export function generateRandomArray(length: number, min = 1, max = 99): number[] {
  const arr: number[] = [];
  for (let i = 0; i < length; i++) {
    arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return arr;
}

export function useEventPlayback(
  events: MergeSortEvent[],
  speed: number
): [number, boolean, (value: boolean) => void, () => void, () => void] {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => {
        const next = current + 1;
        if (next >= events.length) {
          setIsPlaying(false);
          return current;
        }

        return next;
      });
    }, speed);

    return () => {
      window.clearInterval(interval);
    };
  }, [events.length, isPlaying, speed]);

  function reset(): void {
    setIndex(0);
    setIsPlaying(false);
  }

  function stepForward(): void {
    setIndex((current) => Math.min(current + 1, Math.max(events.length - 1, 0)));
  }

  return [index, isPlaying, setIsPlaying, reset, stepForward];
}
