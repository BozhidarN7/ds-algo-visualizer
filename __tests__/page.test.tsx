import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Home from '@/app/page';

describe('Home page', () => {
  it('renders the landing experience', () => {
    render(<Home />);

    expect(screen.getByText(/visualizer/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show help/i })).toBeInTheDocument();
  });

  it('includes the visualizer help content when opened', async () => {
    render(<Home />);

    const toggle = screen.getByRole('button', { name: /show help/i });
    toggle.click();

    expect(screen.getByText('Visualizer controls')).toBeInTheDocument();
    expect(screen.getByText('Play / Pause')).toBeInTheDocument();
    expect(screen.getByText('Step Forward')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
  });
});
