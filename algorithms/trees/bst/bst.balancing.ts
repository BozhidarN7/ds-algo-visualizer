import type { BstEvent } from '@/data-structures/trees/bst';
import { createEvent } from '@/data-structures/trees/bst';

export type BalancingResult = {
  events: BstEvent[];
};

export function simulateBstBalancing(): BalancingResult {
  return {
    events: [createEvent('rotate', null, null, { note: 'balancing not implemented' })],
  };
}
