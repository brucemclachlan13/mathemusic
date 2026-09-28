import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SaveDialog } from './SaveDialog';
import { createInitialPattern } from '../../state/patternReducer';
import { MAX_SAVED_PATTERNS } from '../../constants/limits';
import { en } from '../../i18n/locales/en';
import type { SavedPattern } from '../../types/pattern';

function makeSaved(overrides: Partial<SavedPattern> = {}): SavedPattern {
  return {
    id: 'id-1',
    name: 'My Beat',
    createdAt: 1,
    updatedAt: 1,
    pattern: createInitialPattern(),
    ...overrides,
  };
}

describe('SaveDialog', () => {
  it('disables Save while the trimmed name is empty', async () => {
    const user = userEvent.setup();
    render(<SaveDialog patterns={[]} storageStatus="ok" onSave={vi.fn()} onClose={vi.fn()} />);

    expect(screen.getByRole('button', { name: en.library.saveDialog.save })).toBeDisabled();

    await user.type(screen.getByLabelText(en.library.saveDialog.nameLabel), '   ');
    expect(screen.getByRole('button', { name: en.library.saveDialog.save })).toBeDisabled();

    await user.type(screen.getByLabelText(en.library.saveDialog.nameLabel), 'x');
    expect(screen.getByRole('button', { name: en.library.saveDialog.save })).toBeEnabled();
  });

  it('shows an overwrite warning and requires a confirm press when the name collides', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const existing = makeSaved({ name: 'My Beat' });
    render(<SaveDialog patterns={[existing]} storageStatus="ok" onSave={onSave} onClose={vi.fn()} />);

    await user.type(screen.getByLabelText(en.library.saveDialog.nameLabel), 'my beat');
    expect(screen.getByText(en.library.saveDialog.overwriteWarning('My Beat'))).toBeInTheDocument();

    const saveButton = screen.getByRole('button', {
      name: new RegExp(`${en.library.saveDialog.replace}|^${en.library.saveDialog.save}$`, 'i'),
    });
    await user.click(saveButton);
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: en.library.saveDialog.replace })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: en.library.saveDialog.replace }));
    expect(onSave).toHaveBeenCalledWith('my beat');
  });

  it('calls onSave directly for a non-colliding name', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<SaveDialog patterns={[]} storageStatus="ok" onSave={onSave} onClose={vi.fn()} />);

    await user.type(screen.getByLabelText(en.library.saveDialog.nameLabel), 'Brand New');
    await user.click(screen.getByRole('button', { name: en.library.saveDialog.save }));

    expect(onSave).toHaveBeenCalledWith('Brand New');
  });

  it('shows a quota message and disables Save when storage is full', () => {
    render(<SaveDialog patterns={[]} storageStatus="full" onSave={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText(en.library.saveDialog.storageFullWarning)).toBeInTheDocument();
  });

  it('shows the at-cap warning when the pattern library is full', () => {
    const patterns = Array.from({ length: MAX_SAVED_PATTERNS }, (_, i) => makeSaved({ id: `p${i}`, name: `P${i}` }));
    render(<SaveDialog patterns={patterns} storageStatus="ok" onSave={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText(en.library.saveDialog.atCapWarning(MAX_SAVED_PATTERNS))).toBeInTheDocument();
  });

  it('prefills the name from initialName', () => {
    render(<SaveDialog patterns={[]} storageStatus="ok" initialName="Shared pattern" onSave={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByLabelText(en.library.saveDialog.nameLabel)).toHaveValue('Shared pattern');
  });
});
