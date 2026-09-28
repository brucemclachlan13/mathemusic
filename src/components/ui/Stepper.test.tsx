import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Stepper } from './Stepper';
import { en } from '../../i18n/locales/en';

describe('Stepper', () => {
  it('renders the label and current value', () => {
    render(<Stepper label="Bars" value={2} min={1} max={4} onChange={() => {}} />);

    expect(screen.getByText('Bars')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('labels the increase/decrease buttons via the translated helpers, using the caller-provided label', () => {
    render(<Stepper label="Bars" value={2} min={1} max={4} onChange={() => {}} />);

    expect(screen.getByRole('button', { name: en.common.stepperDecrease('Bars') })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.common.stepperIncrease('Bars') })).toBeInTheDocument();
  });

  it('calls onChange with value - 1 when decrement is clicked', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Stepper label="Bars" value={2} min={1} max={4} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: en.common.stepperDecrease('Bars') }));

    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('calls onChange with value + 1 when increment is clicked', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<Stepper label="Bars" value={2} min={1} max={4} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: en.common.stepperIncrease('Bars') }));

    expect(onChange).toHaveBeenCalledWith(3);
  });

  it('disables decrement at min and increment at max', () => {
    render(<Stepper label="Bars" value={1} min={1} max={1} onChange={() => {}} />);

    expect(screen.getByRole('button', { name: en.common.stepperDecrease('Bars') })).toBeDisabled();
    expect(screen.getByRole('button', { name: en.common.stepperIncrease('Bars') })).toBeDisabled();
  });
});
