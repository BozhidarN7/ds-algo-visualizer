import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VisualizerHelpPanel } from '@/components/VisualizerHelpPanel';

describe('VisualizerHelpPanel', () => {
  it('renders the title, description, controls, and shortcuts', () => {
    render(
      <VisualizerHelpPanel
        title="BST Visualizer Help"
        description="This visualization shows how values are inserted and traversed in a binary search tree."
        controls={[
          { label: 'Play', description: 'Start the animation.' },
          { label: 'Reset', description: 'Return to the initial tree state.' },
        ]}
        shortcuts={[
          { keys: 'Space', description: 'Play or pause the animation.' },
          { keys: 'R', description: 'Reset the current visualization.' },
        ]}
      />,
    );

    expect(screen.getByText('BST Visualizer Help')).toBeInTheDocument();
    expect(
      screen.getByText('This visualization shows how values are inserted and traversed in a binary search tree.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Play')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
    expect(screen.getByText('Space')).toBeInTheDocument();
    expect(screen.getByText('R')).toBeInTheDocument();
  });

  it('shows the help content for a traversal visualizer', () => {
    render(
      <VisualizerHelpPanel
        title="BFS Visualizer Help"
        description="This visualization highlights the breadth-first traversal order across the tree level by level."
        controls={[
          { label: 'Step forward', description: 'Advance to the next traversal state.' },
          { label: 'Step backward', description: 'Go back to the previous state.' },
        ]}
        shortcuts={[
          { keys: '→', description: 'Step forward one state.' },
          { keys: '←', description: 'Step backward one state.' },
        ]}
      />,
    );

    expect(screen.getByText('BFS Visualizer Help')).toBeInTheDocument();
    expect(
      screen.getByText('This visualization highlights the breadth-first traversal order across the tree level by level.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Step forward')).toBeInTheDocument();
    expect(screen.getByText('Step backward')).toBeInTheDocument();
    expect(screen.getByText('→')).toBeInTheDocument();
    expect(screen.getByText('←')).toBeInTheDocument();
  });
});