import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readStoredLanguage, writeLanguage } from './languageStorage';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('readStoredLanguage / writeLanguage round-trip', () => {
  it('reads back exactly what was written', () => {
    writeLanguage('af');
    expect(readStoredLanguage()).toBe('af');
  });

  it('returns null when nothing has been stored yet', () => {
    expect(readStoredLanguage()).toBeNull();
  });

  it('reads back an unknown code as-is (validation is the registry\'s job, not storage\'s)', () => {
    writeLanguage('xx-not-real');
    expect(readStoredLanguage()).toBe('xx-not-real');
  });

  it('read survives a localStorage that throws (e.g. Safari private mode)', () => {
    vi.spyOn(window.localStorage.__proto__, 'getItem').mockImplementation(() => {
      throw new DOMException('nope');
    });
    expect(readStoredLanguage()).toBeNull();
  });

  it('write survives a localStorage that throws rather than propagating', () => {
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {
      throw new DOMException('nope');
    });
    expect(() => writeLanguage('af')).not.toThrow();
  });
});
