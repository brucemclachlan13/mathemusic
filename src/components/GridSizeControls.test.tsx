import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { GridSizeControls } from './GridSizeControls';
import { en } from '../i18n/locales/en';

describe('GridSizeControls', () => {
  it('renders translated Bars and Beats per bar steppers with their current values', () => {
    render(
      <GridSizeControls bars={2} beatsPerBar={4} onBarsChange={() => {}} onBeatsPerBarChange={() => {}} />,
    );

    expect(screen.getByText(en.grid.barsLabel)).toBeInTheDocument();
    expect(screen.getByText(en.grid.beatsPerBarLabel)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: en.common.stepperIncrease(en.grid.barsLabel) }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: en.common.stepperIncrease(en.grid.beatsPerBarLabel) }),
    ).toBeInTheDocument();
  });

  it('calls onBarsChange, not onBeatsPerBarChange, when the Bars stepper is used', async () => {
    const onBarsChange = vi.fn();
    const onBeatsPerBarChange = vi.fn();
    const user = userEvent.setup();
    render(
      <GridSizeControls
        bars={2}
        beatsPerBar={4}
        onBarsChange={onBarsChange}
        onBeatsPerBarChange={onBeatsPerBarChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: en.common.stepperIncrease(en.grid.barsLabel) }));

    expect(onBarsChange).toHaveBeenCalledWith(3);
    expect(onBeatsPerBarChange).not.toHaveBeenCalled();
  });

  it('calls onBeatsPerBarChange, not onBarsChange, when the Beats per bar stepper is used', async () => {
    const onBarsChange = vi.fn();
    const onBeatsPerBarChange = vi.fn();
    const user = userEvent.setup();
    render(
      <GridSizeControls
        bars={2}
        beatsPerBar={4}
        onBarsChange={onBarsChange}
        onBeatsPerBarChange={onBeatsPerBarChange}
      />,
    );

    await user.click(
      screen.getByRole('button', { name: en.common.stepperDecrease(en.grid.beatsPerBarLabel) }),
    );

    expect(onBeatsPerBarChange).toHaveBeenCalledWith(3);
    expect(onBarsChange).not.toHaveBeenCalled();
  });
});
