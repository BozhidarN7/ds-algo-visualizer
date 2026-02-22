import type { BstNodeId } from './bst.types';

export type BstEventType = 'insert' | 'delete' | 'visit' | 'rotate' | 'compare';

export type BstEvent = {
  type: BstEventType;
  nodeId: BstNodeId | null;
  value: number | null;
  meta?: Record<string, string | number | boolean>;
};

export function createEvent(
  type: BstEventType,
  nodeId: BstNodeId | null,
  value: number | null,
  meta?: Record<string, string | number | boolean>
): BstEvent {
  return {
    type,
    nodeId,
    value,
    meta,
  };
}
