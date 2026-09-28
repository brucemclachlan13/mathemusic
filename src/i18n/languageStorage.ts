const STORAGE_KEY = 'mathemusic.lang.v1';

/** Mirrors src/lib/storage.ts's try/catch guard — must not throw in Safari private browsing. */
export function readStoredLanguage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeLanguage(code: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Best effort — losing the persisted choice is fine, throwing on every switch isn't.
  }
}
