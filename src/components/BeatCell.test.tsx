import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BeatCell } from './BeatCell';

describe('BeatCell', () => {
  it('calls onToggle when clicked', async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(<BeatCell bar={0} beat={0} beatsPerBar={4} isActive={false} isPlayhead={false} onToggle={onToggle} />);

    await user.click(screen.getByRole('button'));

    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('reflects active state via aria-pressed and label', () => {
    render(<BeatCell bar={0} beat={2} beatsPerBar={4} isActive={true} isPlayhead={false} onToggle={() => {}} />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAccessibleName(/beat 3 of 4/i);
    expect(button).toHaveAccessibleName(/on/i);
  });

  it('reflects inactive state via aria-pressed and label', () => {
    render(<BeatCell bar={1} beat={0} beatsPerBar={4} isActive={false} isPlayhead={false} onToggle={() => {}} />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAccessibleName(/bar 2 beat 1/i);
    expect(button).toHaveAccessibleName(/off/i);
  });
});
