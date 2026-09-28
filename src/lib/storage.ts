import { sanitizePattern } from './patternSanitize';
import type { PatternLibrary, SavedPattern, StorageStatus } from '../types/pattern';

const STORAGE_KEY = 'mathemusic.library.v1';
const PROBE_KEY = `${STORAGE_KEY}.probe`;

export function isStorageAvailable(): boolean {
  try {
    window.localStorage.setItem(PROBE_KEY, '1');
    window.localStorage.removeItem(PROBE_KEY);
    return true;
  } catch {
    // Safari private mode (and SSR/no-window) throw on write, not on access.
    return false;
  }
}

function isSavedPatternShaped(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && 'id' in value && 'name' in value && 'pattern' in value;
}

function sanitizeSavedPattern(raw: unknown): SavedPattern | null {
  if (!isSavedPatternShaped(raw)) return null;
  const { id, name, createdAt, updatedAt, pattern } = raw as Record<string, unknown>;
  if (typeof id !== 'string' || !id) return null;
  if (typeof name !== 'string' || !name.trim()) return null;
  if (typeof createdAt !== 'number' || typeof updatedAt !== 'number') return null;
  const sanitized = sanitizePattern(pattern);
  if (!sanitized) return null;
  return { id, name, createdAt, updatedAt, pattern: sanitized };
}

/** One corrupt row must not lose the whole library, so invalid entries are dropped, not thrown. */
export function readLibrary(): { patterns: SavedPattern[]; status: StorageStatus } {
  if (!isStorageAvailable()) return { patterns: [], status: 'unavailable' };

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return { patterns: [], status: 'ok' };

  let envelope: unknown;
  try {
    envelope = JSON.parse(raw);
  } catch {
    return { patterns: [], status: 'ok' };
  }

  if (
    typeof envelope !== 'object' ||
    envelope === null ||
    (envelope as PatternLibrary).version !== 1 ||
    !Array.isArray((envelope as PatternLibrary).patterns)
  ) {
    return { patterns: [], status: 'ok' };
  }

  const patterns = (envelope as PatternLibrary).patterns
    .map(sanitizeSavedPattern)
    .filter((p): p is SavedPattern => p !== null);
  return { patterns, status: 'ok' };
}

export function writeLibrary(patterns: SavedPattern[]): StorageStatus {
  const envelope: PatternLibrary = { version: 1, patterns };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(envelope));
    return 'ok';
  } catch (err) {
    // DOMException isn't always `instanceof Error` across environments, so read `.name` structurally.
    const name = (err as { name?: string } | null)?.name ?? '';
    if (name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED') return 'full';
    return 'unavailable';
  }
}
