'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { AppStore, makeStore } from '.';
import { restoreSession } from './authSlice';

/**
 * Creates one store per browser session and rehydrates any stored JWT on mount.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) storeRef.current = makeStore();

  useEffect(() => {
    void storeRef.current?.dispatch(restoreSession());
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
