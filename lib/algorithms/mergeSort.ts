export type MergeSortStep = {
  type: 'compare' | 'merge';
  array: number[];
  left?: number;
  mid?: number;
  right?: number;
};

function merge(left: number[], right: number[], steps: MergeSortStep[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    steps.push({
      type: 'compare',
      array: [...result, ...left.slice(i), ...right.slice(j)],
      left: i,
      mid: left.length,
      right: j,
    });

    if (left[i] <= right[j]) {
      result.push(left[i]);
      i += 1;
    } else {
      result.push(right[j]);
      j += 1;
    }
  }

  while (i < left.length) {
    result.push(left[i]);
    i += 1;
  }

  while (j < right.length) {
    result.push(right[j]);
    j += 1;
  }

  steps.push({ type: 'merge', array: [...result] });
  return result;
}

export function mergeSortWithSteps(input: number[]): { sorted: number[]; steps: MergeSortStep[] } {
  const steps: MergeSortStep[] = [];

  const sort = (arr: number[]): number[] => {
    if (arr.length <= 1) return [...arr];

    const middle = Math.floor(arr.length / 2);
    const left = sort(arr.slice(0, middle));
    const right = sort(arr.slice(middle));
    return merge(left, right, steps);
  };

  const sorted = sort(input);
  return { sorted, steps };
}
