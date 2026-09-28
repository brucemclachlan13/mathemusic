import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useHashRoute } from './useHashRoute';

afterEach(() => {
  window.location.hash = '';
});

describe('useHashRoute', () => {
  it('reflects the hash already present at mount', () => {
    window.location.hash = '#about';

    const { result } = renderHook(() => useHashRoute());

    expect(result.current).toBe('about');
  });

  it('flips route on hashchange', () => {
    window.location.hash = '#play';
    const { result } = renderHook(() => useHashRoute());
    expect(result.current).toBe('app');

    act(() => {
      window.location.hash = '#resources';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current).toBe('resources');
  });

  it('removes the hashchange listener on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    const { unmount } = renderHook(() => useHashRoute());

    unmount();

    expect(removeSpy).toHaveBeenCalledWith('hashchange', expect.any(Function));
    removeSpy.mockRestore();
  });
});
