import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VisualizerLayout } from '@/components/VisualizerLayout';

describe('VisualizerLayout', () => {
  it('renders the shared help panel alongside visualizer content', () => {
    render(
      <VisualizerLayout
        title="Merge Sort Visualizer"
        description="Explore how the array is split and merged during the sorting process."
        help={{
          title: 'Merge Sort Help',
          description: 'This visualization shows the divide-and-conquer process used to sort the array.',
          controls: [
            { label: 'Play', description: 'Start or resume sorting.' },
            { label: 'Reset', description: 'Return to the original array.' },
          ],
          shortcuts: [
            { keys: 'Space', description: 'Play or pause sorting.' },
            { keys: 'R', description: 'Reset the visualization.' },
          ],
        }}
      >
        <div>Visualizer content</div>
      </VisualizerLayout>,
    );

    expect(screen.getByText('Merge Sort Visualizer')).toBeInTheDocument();
    expect(screen.getByText('Explore how the array is split and merged during the sorting process.')).toBeInTheDocument();
    expect(screen.getByText('Merge Sort Help')).toBeInTheDocument();
    expect(screen.getByText('Play')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
    expect(screen.getByText('Space')).toBeInTheDocument();
    expect(screen.getByText('R')).toBeInTheDocument();
    expect(screen.getByText('Visualizer content')).toBeInTheDocument();
  });
});