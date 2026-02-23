import type { MergeSortEvent, MergeSortEventType } from '@/data-structures/sorting/merge-sort';

export type MergeSortRunnerHelpers = {
  createEvent: (
    type: MergeSortEventType,
    array: number[],
    leftIndex: number | null,
    rightIndex: number | null,
    midIndex: number | null,
    swapFromIndex?: number | null,
    swapToIndex?: number | null,
    elementIds?: number[],
    meta?: Record<string, string | number | boolean>
  ) => MergeSortEvent;
  mergeSort: (arr: number[]) => { events: MergeSortEvent[]; result: number[] };
};

export type MergeSortRunnerResult = {
  events: MergeSortEvent[];
};

export type MergeSortRunnerError = {
  message: string;
};

export type MergeSortRunnerResponse =
  | { ok: true; result: MergeSortRunnerResult }
  | { ok: false; error: MergeSortRunnerError };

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

export function executeMergeSortRunner(
  code: string,
  array: number[],
  helpers: MergeSortRunnerHelpers
): MergeSortRunnerResponse {
  try {
    const runnerFactory = new Function(
      'helpers',
      `"use strict";\nconst { createEvent, mergeSort } = helpers;\n${getRunnerSource(code)}`
    ) as (helpers: MergeSortRunnerHelpers) => { run: (array: number[]) => MergeSortEvent[] };

    const { run } = runnerFactory(helpers);
    if (typeof run !== 'function') {
      return {
        ok: false,
        error: { message: 'No run() export found. Please export function run(array) { ... }.' },
      };
    }

    const events = run(array);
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
