import type { DfsEvent, DfsEventType, GraphNodeId } from './dfs.types';

export function createEvent(
  type: DfsEventType,
  nodeId: GraphNodeId | null,
  value: string | null,
  meta?: Record<string, string | number | boolean>
): DfsEvent {
  return {
    type,
    nodeId,
    value,
    meta,
  };
}
