import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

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

    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Bar 1 beat/i }).length).toBeGreaterThan(0);
  });

  it('renders the grid and transport controls on the #play route', () => {
    window.location.hash = '#play';
    render(<App />);

    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('navigating to #about renders the About page and hides transport controls', () => {
    window.location.hash = '#about';
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'About MatheMusic' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument();
  });

  it('a hashchange back to #play restores the grid with pattern state intact', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cell = screen.getByRole('button', { name: /Bar 1 beat 1 of 4/i });
    await user.click(cell);
    expect(cell).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      window.location.hash = '#about';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('heading', { level: 1, name: 'About MatheMusic' })).toBeInTheDocument();

    act(() => {
      window.location.hash = '#play';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    const restoredCell = screen.getByRole('button', { name: /Bar 1 beat 1 of 4/i });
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
