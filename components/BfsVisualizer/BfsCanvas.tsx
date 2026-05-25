'use client';

interface BfsNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

interface BfsEdge {
  from: string;
  to: string;
}

interface BfsCanvasProps {
  nodes: BfsNode[];
  edges: BfsEdge[];
  startNodeId?: string;
}

export function BfsCanvas({ nodes, edges, startNodeId }: BfsCanvasProps) {
  return (
    <div className="h-full w-full rounded-lg border border-border/60 bg-card p-4">
      <div className="mb-3 text-sm text-muted-foreground">
        Start node: <span className="font-medium text-foreground">{startNodeId ?? nodes[0]?.id}</span>
      </div>
      <div className="space-y-2">
        <div className="text-sm font-medium">Nodes</div>
        <div className="flex flex-wrap gap-2">
          {nodes.map((node) => (
            <span key={node.id} className="rounded-full border px-3 py-1 text-sm">
              {node.label}
            </span>
          ))}
        </div>
        <div className="text-sm font-medium">Edges</div>
        <div className="space-y-1 text-sm text-muted-foreground">
          {edges.map((edge) => (
            <div key={`${edge.from}-${edge.to}`}>
              {edge.from} → {edge.to}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
