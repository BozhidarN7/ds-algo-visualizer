import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BfsVisualizer } from '../components/BfsVisualizer/BfsVisualizer';

describe('BfsVisualizer playback controls', () => {
  it('starts in a paused state with step and reset enabled', () => {
    render(<BfsVisualizer />);

    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Step' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Reset' })).toBeEnabled();
  });

  it('toggles between play and pause', async () => {
    const user = userEvent.setup();
    render(<BfsVisualizer />);

    await user.click(screen.getByRole('button', { name: 'Play' }));

    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
  });

  it('fires the step callback only when paused', async () => {
    const user = userEvent.setup();
    const onStep = vi.fn();

    render(<BfsVisualizer onStep={onStep} />);

    await user.click(screen.getByRole('button', { name: 'Step' }));

    expect(onStep).toHaveBeenCalledTimes(1);
  });

  it('resets the visualization when reset is clicked', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    render(<BfsVisualizer onReset={onReset} />);

    await user.click(screen.getByRole('button', { name: 'Reset' }));

    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it('prevents stepping while playing', async () => {
    const user = userEvent.setup();
    const onStep = vi.fn();

    render(<BfsVisualizer isPlaying onStep={onStep} />);

    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Step' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Step' }));

    expect(onStep).not.toHaveBeenCalled();
  });

  it('prevents reset while playing if the control is disabled', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    render(<BfsVisualizer isPlaying onReset={onReset} />);

    expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Reset' }));

    expect(onReset).not.toHaveBeenCalled();
  });
});
