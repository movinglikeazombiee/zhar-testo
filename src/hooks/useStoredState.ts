import { useEffect, useState } from 'react';

/** useState that survives page reloads. `parse` validates whatever was stored. */
export function useStoredState<T>(key: string, parse: (stored: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? 'null'));
    } catch {
      return parse(null);
    }
  });

  // Another tab changed the same data: take it, otherwise this tab would overwrite it.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== key) return;
      try {
        const next = parse(JSON.parse(event.newValue ?? 'null'));
        setValue((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
      } catch {
        // Ignore unreadable data.
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, parse]);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the site keeps working without it.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
