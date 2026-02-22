import { useEffect, useState } from 'react';

import type { BstEvent } from '@/data-structures/trees/bst';

export function compareNumbers(left: number, right: number): number {
  return left - right;
}

export function parseInputValue(value: string): number | null {
  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return null;
  }

  return parsed;
}

export function useEventPlayback(
  events: BstEvent[],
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
