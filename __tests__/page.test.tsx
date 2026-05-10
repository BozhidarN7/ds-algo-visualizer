import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Home from '@/app/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe('Home page', () => {
  it('renders the main app shell and onboarding help trigger', () => {
    render(<Home />);

    expect(screen.getByRole('heading', { name: /ds algo visualizer/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /open getting started walkthrough/i }),
    ).toBeInTheDocument();
  });

  it('shows the walkthrough once for first-time visitors', () => {
    const openWalkthrough = vi.fn();
    vi.spyOn(window.localStorage.__proto__, 'getItem').mockReturnValue(null);
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => undefined);

    render(<Home openGettingStartedWalkthrough={openWalkthrough} />);

    expect(openWalkthrough).toHaveBeenCalledTimes(1);
    expect(window.localStorage.setItem).toHaveBeenCalled();
  });
});
