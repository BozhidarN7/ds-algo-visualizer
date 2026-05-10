import { describe, expect, it } from 'vitest';

import { visualizerOnboarding } from '../data/visualizer-onboarding';
import { exploreCatalog } from '../data/explore-catalog';

/**
 * Additional non-UI coverage for static app data used to prepare the learning
 * experience and navigation between visualizers.
 */

describe('visualizer support data', () => {
  it('exposes onboarding content in a stable, non-empty structure', () => {
    expect(Array.isArray(visualizerOnboarding)).toBe(true);
    expect(visualizerOnboarding.length).toBeGreaterThan(0);

    const onboardingText = JSON.stringify(visualizerOnboarding);
    expect(onboardingText.length).toBeGreaterThan(10);
  });

  it('exposes the explore catalog with visualizer entries', () => {
    expect(Array.isArray(exploreCatalog)).toBe(true);
    expect(exploreCatalog.length).toBeGreaterThan(0);

    const catalogText = JSON.stringify(exploreCatalog).toLowerCase();
    expect(catalogText).toContain('bfs');
    expect(catalogText).toContain('dfs');
  });
});
