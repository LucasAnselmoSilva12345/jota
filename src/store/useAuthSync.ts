import { useEffect } from 'react';
import { useAuthStore } from './auth.store';

/** Hidrata o store a partir do localStorage e sincroniza entre abas. */
export function useAuthSync() {
  useEffect(() => {
    useAuthStore.persist.rehydrate();

    const onStorage = (event: StorageEvent) => {
      if (event.key === useAuthStore.persist.getOptions().name) {
        useAuthStore.persist.rehydrate();
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
}
