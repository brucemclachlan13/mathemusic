import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { en } from './i18n/locales/en';

const stopMock = vi.fn();
let mockIsPlaying = false;

vi.mock('./audio/useSequencer', () => ({
  useSequencer: () => ({
    isPlaying: mockIsPlaying,
    isLoaded: true,
    playheadIndex: null,
    play: vi.fn(),
    stop: stopMock,
  }),
}));

beforeEach(() => {
  mockIsPlaying = false;
  stopMock.mockClear();
  window.location.hash = '';
});

afterEach(() => {
  window.location.hash = '';
});

describe('App routing', () => {
  it('renders the grid and transport controls on the default (app) route', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: en.transport.play })).toBeInTheDocument();
    const firstCellLabel = en.beatCell.label({
      bar: 0,
      beatsPerBar: 4,
      beatIndex: 0,
      numerator: 1,
      denominator: 4,
      isActive: false,
    });
    expect(screen.getByRole('button', { name: firstCellLabel })).toBeInTheDocument();
  });

  it('renders the grid and transport controls on the #play route', () => {
    window.location.hash = '#play';
    render(<App />);

    expect(screen.getByRole('button', { name: en.transport.play })).toBeInTheDocument();
  });

  it('navigating to #about renders the About page and hides transport controls', () => {
    window.location.hash = '#about';
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: en.about.pageTitle })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: en.transport.play })).not.toBeInTheDocument();
  });

  it('a hashchange back to #play restores the grid with pattern state intact', async () => {
    const user = userEvent.setup();
    render(<App />);

    const inactiveLabel = en.beatCell.label({
      bar: 0,
      beatsPerBar: 4,
      beatIndex: 0,
      numerator: 1,
      denominator: 4,
      isActive: false,
    });
    const activeLabel = en.beatCell.label({
      bar: 0,
      beatsPerBar: 4,
      beatIndex: 0,
      numerator: 1,
      denominator: 4,
      isActive: true,
    });

    const cell = screen.getByRole('button', { name: inactiveLabel });
    await user.click(cell);
    expect(cell).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      window.location.hash = '#about';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('heading', { level: 1, name: en.about.pageTitle })).toBeInTheDocument();

    act(() => {
      window.location.hash = '#play';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    const restoredCell = screen.getByRole('button', { name: activeLabel });
    expect(restoredCell).toHaveAttribute('aria-pressed', 'true');
  });

  it('calls stop when navigating away from the app route while playing', () => {
    mockIsPlaying = true;
    render(<App />);

    act(() => {
      window.location.hash = '#resources';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(stopMock).toHaveBeenCalled();
  });
});
