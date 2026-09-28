import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PatternList } from './PatternList';
import { createInitialPattern } from '../../state/patternReducer';
import { en } from '../../i18n/locales/en';
import type { SavedPattern } from '../../types/pattern';

function makeSaved(overrides: Partial<SavedPattern> = {}): SavedPattern {
  return {
    id: 'id-1',
    name: 'My Beat',
    createdAt: 1,
    updatedAt: 1,
    pattern: { ...createInitialPattern(), bars: 2, beatsPerBar: 4, bpm: 95 },
    ...overrides,
  };
}

describe('PatternList', () => {
  it('shows an empty state when there are no saved patterns', () => {
    render(<PatternList patterns={[]} onLoad={vi.fn()} onRename={vi.fn()} onDelete={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText(en.library.list.emptyState)).toBeInTheDocument();
  });

  it('renders a summary line and calls onLoad with the saved pattern', async () => {
    const user = userEvent.setup();
    const onLoad = vi.fn();
    const saved = makeSaved();
    render(<PatternList patterns={[saved]} onLoad={onLoad} onRename={vi.fn()} onDelete={vi.fn()} onClose={vi.fn()} />);

    expect(
      screen.getByText(en.library.list.summary({ bars: 2, beatsPerBar: 4, bpm: 95 })),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: en.library.list.loadAria(saved.name) }));
    expect(onLoad).toHaveBeenCalledWith(saved);
  });

  it('requires a second confirming press before calling onDelete', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    const saved = makeSaved();
    render(<PatternList patterns={[saved]} onLoad={vi.fn()} onRename={vi.fn()} onDelete={onDelete} onClose={vi.fn()} />);

    const deleteButton = screen.getByRole('button', { name: en.library.list.deleteAria(saved.name) });
    await user.click(deleteButton);
    expect(onDelete).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: en.library.list.confirmDeleteAria(saved.name) }));
    expect(onDelete).toHaveBeenCalledWith(saved.id);
  });

  it('renames inline and blocks a colliding name with error text', async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    const a = makeSaved({ id: 'a', name: 'Alpha' });
    const b = makeSaved({ id: 'b', name: 'Beta' });
    render(<PatternList patterns={[a, b]} onLoad={vi.fn()} onRename={onRename} onDelete={vi.fn()} onClose={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: en.library.list.renameAria('Alpha') }));
    const input = screen.getByLabelText(en.library.list.renameAria('Alpha'));
    await user.clear(input);
    await user.type(input, 'Beta');

    expect(screen.getByText(en.library.list.collisionWarning('Beta'))).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.library.list.confirmRenameAria('Alpha') })).toBeDisabled();

    await user.clear(input);
    await user.type(input, 'Gamma');
    await user.click(screen.getByRole('button', { name: en.library.list.confirmRenameAria('Alpha') }));
    expect(onRename).toHaveBeenCalledWith('a', 'Gamma');
  });

  it('gives every action button an accessible name that includes the pattern name', () => {
    const saved = makeSaved({ name: 'Cool Groove' });
    render(<PatternList patterns={[saved]} onLoad={vi.fn()} onRename={vi.fn()} onDelete={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: en.library.list.loadAria('Cool Groove') })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.library.list.renameAria('Cool Groove') })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.library.list.deleteAria('Cool Groove') })).toBeInTheDocument();
  });
});
