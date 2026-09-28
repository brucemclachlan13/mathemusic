import { MAX_SAVED_PATTERNS } from '../constants/limits';
import type { LibraryAction, SavedPattern } from '../types/pattern';

export function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

function createId(): string {
  return crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function sortByUpdatedAtDesc(patterns: SavedPattern[]): SavedPattern[] {
  return patterns.slice().sort((a, b) => b.updatedAt - a.updatedAt);
}

// Callers compute user-facing hints (overwrite warning, cap reached, collision) before dispatching; invalid actions just no-op here.
export function libraryReducer(patterns: SavedPattern[], action: LibraryAction): SavedPattern[] {
  switch (action.type) {
    case 'hydrate':
      // Not dispatched yet (useLibrary hydrates via the useReducer-equivalent initializer) — reserved for a future cross-tab `storage` event listener.
      return sortByUpdatedAtDesc(action.patterns);

    case 'save': {
      const target = normalizeName(action.name);
      if (!target) return patterns;

      const existing = patterns.find((p) => normalizeName(p.name) === target);
      if (existing) {
        const updated: SavedPattern = {
          ...existing,
          name: action.name.trim(),
          pattern: action.pattern,
          updatedAt: action.now,
        };
        return sortByUpdatedAtDesc(patterns.map((p) => (p.id === existing.id ? updated : p)));
      }

      if (patterns.length >= MAX_SAVED_PATTERNS) return patterns;

      const saved: SavedPattern = {
        id: action.id ?? createId(),
        name: action.name.trim(),
        createdAt: action.now,
        updatedAt: action.now,
        pattern: action.pattern,
      };
      return sortByUpdatedAtDesc([saved, ...patterns]);
    }

    case 'rename': {
      const target = normalizeName(action.name);
      if (!target) return patterns;

      const collision = patterns.find((p) => p.id !== action.id && normalizeName(p.name) === target);
      if (collision) return patterns;

      return sortByUpdatedAtDesc(
        patterns.map((p) => (p.id === action.id ? { ...p, name: action.name.trim(), updatedAt: action.now } : p)),
      );
    }

    case 'delete':
      return patterns.filter((p) => p.id !== action.id);

    default:
      return patterns;
  }
}
