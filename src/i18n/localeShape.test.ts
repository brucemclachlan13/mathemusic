import { describe, expect, it } from 'vitest';
import { AVAILABLE_LANGUAGES } from './languages';
import { en } from './locales/en';

/**
 * Deep-walks two objects and asserts identical key paths and identical
 * `typeof` at every leaf. Catches a missing key, a wrong type, or an
 * accidental `as any` slipping past `tsc` in any locale file, present or future.
 */
function assertSameShape(actual: unknown, expected: unknown, path: string): void {
  if (expected === null || typeof expected !== 'object') {
    expect(typeof actual, `type mismatch at ${path}`).toBe(typeof expected);
    return;
  }

  expect(actual !== null && typeof actual === 'object', `expected an object at ${path}`).toBe(true);

  const expectedKeys = Object.keys(expected as Record<string, unknown>).sort();
  const actualKeys = Object.keys(actual as Record<string, unknown>).sort();
  expect(actualKeys, `key mismatch at ${path}`).toEqual(expectedKeys);

  for (const key of expectedKeys) {
    assertSameShape(
      (actual as Record<string, unknown>)[key],
      (expected as Record<string, unknown>)[key],
      `${path}.${key}`,
    );
  }
}

describe('locale shape parity', () => {
  for (const language of AVAILABLE_LANGUAGES) {
    it(`${language.code} matches en's key structure and leaf types`, async () => {
      const translations = await language.load();
      assertSameShape(translations, en, language.code);
    });
  }
});
