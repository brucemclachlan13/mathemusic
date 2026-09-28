import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BeatCell } from './BeatCell';
import { en } from '../i18n/locales/en';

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
    const expectedLabel = en.beatCell.label({
      bar: 0,
      beatsPerBar: 4,
      beatIndex: 2,
      numerator: 3,
      denominator: 4,
      isActive: true,
    });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAccessibleName(expectedLabel);
  });

  it('reflects inactive state via aria-pressed and label', () => {
    render(<BeatCell bar={1} beat={0} beatsPerBar={4} isActive={false} isPlayhead={false} onToggle={() => {}} />);

    const button = screen.getByRole('button');
    const expectedLabel = en.beatCell.label({
      bar: 1,
      beatsPerBar: 4,
      beatIndex: 0,
      numerator: 1,
      denominator: 4,
      isActive: false,
    });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAccessibleName(expectedLabel);
  });
});
