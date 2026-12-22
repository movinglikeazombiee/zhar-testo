import { useCallback, useEffect, useState, type SetStateAction } from 'react';

/** useState that survives page reloads. `parse` validates whatever was stored. */
export function useStoredState<T>(key: string, parse: (stored: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? 'null'));
    } catch {
      return parse(null);
    }
  });

  // Another tab changed the same data: show it here too. Nothing is written back,
  // otherwise two tabs that read a value differently would keep overwriting each other.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== key) return;
      try {
        setValue(parse(JSON.parse(event.newValue ?? 'null')));
      } catch {
        // Ignore unreadable data.
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, parse]);

  /** Only changes made in this tab are saved. */
  const update = useCallback(
    (action: SetStateAction<T>) => {
      setValue((current) => {
        const next = action instanceof Function ? action(current) : action;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // Storage can be full or blocked; the site keeps working without it.
        }
        return next;
      });
    },
    [key],
  );

  return [value, update] as const;
}
