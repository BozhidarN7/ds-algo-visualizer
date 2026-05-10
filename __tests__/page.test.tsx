import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';

describe('Home page', () => {
  it('renders the main app shell and onboarding help trigger', () => {
    render(<Home />);

    expect(screen.getByRole('heading', { name: /ds algo visualizer/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open getting started walkthrough/i })).toBeInTheDocument();
  });
});
