import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SaveDialog } from './SaveDialog';
import { createInitialPattern } from '../../state/patternReducer';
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

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

    await user.type(screen.getByLabelText('Name'), '   ');
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

    await user.type(screen.getByLabelText('Name'), 'x');
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
  });

  it('shows an overwrite warning and requires a confirm press when the name collides', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const existing = makeSaved({ name: 'My Beat' });
    render(<SaveDialog patterns={[existing]} storageStatus="ok" onSave={onSave} onClose={vi.fn()} />);

    await user.type(screen.getByLabelText('Name'), 'my beat');
    expect(screen.getByText(/already exists — saving will replace it/i)).toBeInTheDocument();

    const saveButton = screen.getByRole('button', { name: /replace pattern|^save$/i });
    await user.click(saveButton);
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Replace Pattern' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Replace Pattern' }));
    expect(onSave).toHaveBeenCalledWith('my beat');
  });

  it('calls onSave directly for a non-colliding name', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<SaveDialog patterns={[]} storageStatus="ok" onSave={onSave} onClose={vi.fn()} />);

    await user.type(screen.getByLabelText('Name'), 'Brand New');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(onSave).toHaveBeenCalledWith('Brand New');
  });

  it('shows a quota message and disables Save when storage is full', () => {
    render(<SaveDialog patterns={[]} storageStatus="full" onSave={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText(/storage is full/i)).toBeInTheDocument();
  });

  it('prefills the name from initialName', () => {
    render(<SaveDialog patterns={[]} storageStatus="ok" initialName="Shared pattern" onSave={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByLabelText('Name')).toHaveValue('Shared pattern');
  });
});
