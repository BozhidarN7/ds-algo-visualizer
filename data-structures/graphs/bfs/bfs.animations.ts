import type { BfsEvent, BfsEventType, GraphNodeId } from './bfs.types';

export type { BfsEvent, BfsEventType };

export function createEvent(
  type: BfsEventType,
  nodeId: GraphNodeId | null,
  value: string | null,
  meta?: Record<string, string | number | boolean>
): BfsEvent {
  return {
    type,
    nodeId,
    value,
    meta,
  };
}
