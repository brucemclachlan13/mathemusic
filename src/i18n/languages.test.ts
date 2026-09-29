import { describe, expect, it } from 'vitest';
import { AVAILABLE_LANGUAGES, resolveInitialLanguage } from './languages';

describe('AVAILABLE_LANGUAGES', () => {
  it('has unique codes', () => {
    const codes = AVAILABLE_LANGUAGES.map((l) => l.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('gives every language a non-empty native name', () => {
    for (const language of AVAILABLE_LANGUAGES) {
      expect(language.nativeName.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('resolveInitialLanguage', () => {
  it('prefers a stored valid code', () => {
    expect(resolveInitialLanguage('af', ['en-US'])).toBe('af');
  });

  it('falls through a garbage/unsupported stored value to navigator languages', () => {
    expect(resolveInitialLanguage('xx-not-real', ['af-ZA'])).toBe('af');
  });

  it('matches an af-ZA navigator language to af', () => {
    expect(resolveInitialLanguage(null, ['af-ZA', 'en-US'])).toBe('af');
  });

  it('falls back to en when nothing matches', () => {
    expect(resolveInitialLanguage(null, ['fr-FR', 'de-DE'])).toBe('en');
  });

  it('falls back to en when there are no navigator languages at all', () => {
    expect(resolveInitialLanguage(null, [])).toBe('en');
  });

  it('matches an xh-ZA navigator language to xh', () => {
    expect(resolveInitialLanguage(null, ['xh-ZA', 'en-US'])).toBe('xh');
  });

  it('prefers a stored xh over navigator languages', () => {
    expect(resolveInitialLanguage('xh', ['en-US'])).toBe('xh');
  });
});
