'use client';

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createProgressStore, PROGRESS_KEY, serverSnapshot } from '@/lib/progress/store';

const Context = createContext<ReturnType<typeof createProgressStore> | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createProgressStore());
  useEffect(() => {
    store.initialize();
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROGRESS_KEY || event.key === null) store.externalChange(event.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [store]);
  return <Context.Provider value={store}>{children}</Context.Provider>;
}

export function useProgress() {
  const store = useContext(Context);
  if (!store) throw new Error('ProgressProvider is missing.');
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, () => serverSnapshot);
  return { ...snapshot, store };
}

export function StorageNotice() {
  const { notice } = useProgress();
  return notice ? <div className="storage-notice" role="status">{notice}</div> : null;
}
