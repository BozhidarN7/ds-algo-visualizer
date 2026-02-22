import type { DfsEvent, DfsEventType, Graph, GraphNodeId } from '@/data-structures/graphs/dfs';

export type DfsRunnerHelpers = {
  createEvent: (
    type: DfsEventType,
    nodeId: GraphNodeId | null,
    value: string | null,
    meta?: Record<string, string | number | boolean>
  ) => DfsEvent;
  traverseDfs: (graph: Graph, startNodeId: GraphNodeId) => { events: DfsEvent[] };
};

export type DfsRunnerResult = {
  events: DfsEvent[];
};

export type DfsRunnerError = {
  message: string;
};

export type DfsRunnerResponse =
  | { ok: true; result: DfsRunnerResult }
  | { ok: false; error: DfsRunnerError };

const RUNNER_EXPORT_RE = /export\s+function\s+run\s*\(/;

function normalizeRunnerCode(code: string): string {
  if (RUNNER_EXPORT_RE.test(code)) {
    return code.replace('export function run', 'function run');
  }

  return code;
}

function getRunnerSource(code: string): string {
  const normalizedCode = normalizeRunnerCode(code);
  return `${normalizedCode}\n\nreturn { run };`;
}

export function executeDfsRunner(
  code: string,
  graph: Graph,
  helpers: DfsRunnerHelpers
): DfsRunnerResponse {
  try {
    const runnerFactory = new Function(
      'helpers',
      `"use strict";\nconst { createEvent, traverseDfs } = helpers;\n${getRunnerSource(code)}`
    ) as (helpers: DfsRunnerHelpers) => { run: (graph: Graph) => DfsEvent[] };

    const { run } = runnerFactory(helpers);
    if (typeof run !== 'function') {
      return {
        ok: false,
        error: { message: 'No run() export found. Please export function run(graph) { ... }.' },
      };
    }

    const events = run(graph);
    if (!Array.isArray(events)) {
      return {
        ok: false,
        error: { message: 'run() must return an array of events.' },
      };
    }

    return { ok: true, result: { events } };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown runtime error.';
    return { ok: false, error: { message } };
  }
}
