"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Values written this session. Used as the source of truth so the game keeps
// working when localStorage is unavailable (private mode, blocked storage).
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable: the in-memory copy still drives the UI.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed storage: drop our cached copy and re-read.
  const onStorage = (event: StorageEvent) => {
    if (event.key === null) memory.clear();
    else memory.delete(event.key);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function parse<T>(raw: string | null, fallback: T, sanitize: (value: unknown) => T): T {
  if (raw === null) return fallback;
  try {
    return sanitize(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

/**
 * useState that survives a reload. The server render and first client render
 * use `fallback`, then the saved value is picked up, so hydration never
 * mismatches. `fallback` and `sanitize` must be stable (module-level) values.
 */
export function usePersistentState<T>(
  key: string,
  fallback: T,
  sanitize: (value: unknown) => T,
) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );

  const value = useMemo(() => parse(raw, fallback, sanitize), [raw, fallback, sanitize]);

  const setValue = useCallback(
    (next: T | ((previous: T) => T)) => {
      const previous = parse(read(key), fallback, sanitize);
      const resolved =
        typeof next === "function" ? (next as (previous: T) => T)(previous) : next;
      write(key, JSON.stringify(resolved));
    },
    [key, fallback, sanitize],
  );

  return [value, setValue] as const;
}
