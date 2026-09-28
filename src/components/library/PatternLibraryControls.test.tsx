import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PatternLibraryControls } from './PatternLibraryControls';
import { en } from '../../i18n/locales/en';

describe('PatternLibraryControls', () => {
  it('shows no count badge when there are no saved patterns', () => {
    render(
      <PatternLibraryControls patternCount={0} storageUnavailable={false} onSave={vi.fn()} onOpenList={vi.fn()} onShare={vi.fn()} />,
    );
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('shows a count badge when there are saved patterns', () => {
    render(
      <PatternLibraryControls patternCount={3} storageUnavailable={false} onSave={vi.fn()} onOpenList={vi.fn()} onShare={vi.fn()} />,
    );
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('disables Save and My Patterns, and shows a note, when storage is unavailable', () => {
    render(
      <PatternLibraryControls patternCount={2} storageUnavailable={true} onSave={vi.fn()} onOpenList={vi.fn()} onShare={vi.fn()} />,
    );
    expect(screen.getByRole('button', { name: en.library.controls.save })).toBeDisabled();
    expect(screen.getByRole('button', { name: new RegExp(en.library.controls.myPatterns, 'i') })).toBeDisabled();
    expect(screen.getByRole('button', { name: en.library.controls.share })).toBeEnabled();
    expect(screen.getByText(en.library.controls.storageUnavailableNote)).toBeInTheDocument();
  });

  it('calls the right handler for each button', async () => {
    const onSave = vi.fn();
    const onOpenList = vi.fn();
    const onShare = vi.fn();
    const user = userEvent.setup();
    render(<PatternLibraryControls patternCount={0} storageUnavailable={false} onSave={onSave} onOpenList={onOpenList} onShare={onShare} />);

    await user.click(screen.getByRole('button', { name: en.library.controls.save }));
    await user.click(screen.getByRole('button', { name: new RegExp(en.library.controls.myPatterns, 'i') }));
    await user.click(screen.getByRole('button', { name: en.library.controls.share }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onOpenList).toHaveBeenCalledTimes(1);
    expect(onShare).toHaveBeenCalledTimes(1);
  });
});
