import type { BstEvent, BstEventType, BstTree } from '@/data-structures/trees/bst';

export type BstRunnerHelpers = {
  createEvent: (
    type: BstEventType,
    nodeId: string | null,
    value: number | null,
    meta?: Record<string, string | number | boolean>
  ) => BstEvent;
  insertValue: (
    tree: BstTree<number>,
    value: number,
    compare: (left: number, right: number) => number
  ) => {
    node: { id: string } | null;
  };
  deleteValue: (
    tree: BstTree<number>,
    value: number,
    compare: (left: number, right: number) => number
  ) => {
    deleted: boolean;
  };
  findValue: (
    tree: BstTree<number>,
    value: number,
    compare: (left: number, right: number) => number
  ) => {
    node: { id: string } | null;
  };
  traverseBst: (
    tree: BstTree<number>,
    order: 'in-order' | 'pre-order' | 'post-order'
  ) => { events: BstEvent[] };
};

export type BstRunnerResult = {
  events: BstEvent[];
};

export type BstRunnerError = {
  message: string;
};

export type BstRunnerResponse =
  | { ok: true; result: BstRunnerResult }
  | { ok: false; error: BstRunnerError };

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

export function executeBstRunner(
  code: string,
  tree: BstTree<number>,
  helpers: BstRunnerHelpers
): BstRunnerResponse {
  try {
    const runnerFactory = new Function(
      'helpers',
      `"use strict";\nconst { createEvent, insertValue, deleteValue, findValue, traverseBst } = helpers;\n${getRunnerSource(
        code
      )}`
    ) as (helpers: BstRunnerHelpers) => { run: (tree: BstTree<number>) => BstEvent[] };

    const { run } = runnerFactory(helpers);
    if (typeof run !== 'function') {
      return {
        ok: false,
        error: { message: 'No run() export found. Please export function run(tree) { ... }.' },
      };
    }

    const events = run(tree);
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
