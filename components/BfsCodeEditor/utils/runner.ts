import type { BfsEvent, BfsEventType, Graph, GraphNodeId } from '@/data-structures/graphs/bfs';

export type BfsRunnerHelpers = {
  createEvent: (
    type: BfsEventType,
    nodeId: GraphNodeId | null,
    value: string | null,
    meta?: Record<string, string | number | boolean>
  ) => BfsEvent;
  traverseBfs: (graph: Graph, startNodeId: GraphNodeId) => { events: BfsEvent[] };
};

export type BfsRunnerResult = {
  events: BfsEvent[];
};

export type BfsRunnerError = {
  message: string;
};

export type BfsRunnerResponse =
  | { ok: true; result: BfsRunnerResult }
  | { ok: false; error: BfsRunnerError };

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

export function executeBfsRunner(
  code: string,
  graph: Graph,
  helpers: BfsRunnerHelpers
): BfsRunnerResponse {
  try {
    const runnerFactory = new Function(
      'helpers',
      `"use strict";\nconst { createEvent, traverseBfs } = helpers;\n${getRunnerSource(code)}`
    ) as (helpers: BfsRunnerHelpers) => { run: (graph: Graph) => BfsEvent[] };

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
