import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import GettingStartedPage from '@/app/getting-started/page';

describe('GettingStartedPage', () => {
  it('renders the BFS onboarding content', () => {
    render(<GettingStartedPage />);

    expect(screen.getByRole('heading', { name: /getting started with breadth-first search/i })).toBeInTheDocument();
    expect(screen.getByText(/sample input/i)).toBeInTheDocument();
    expect(screen.getByText(/step-by-step walkthrough/i)).toBeInTheDocument();
    expect(screen.getByText(/how to modify this example/i)).toBeInTheDocument();
    expect(screen.getByText(/pick the starting node/i)).toBeInTheDocument();
  });
});
