import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'heidi.viewMode';
const ViewModeContext = createContext({ mode: 'einfach', expert: false, setMode: () => {} });

export function ViewModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'expert' ? 'expert' : 'einfach';
    } catch {
      return 'einfach';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* Speicher nicht verfügbar. Modus gilt nur für diese Sitzung */
    }
  }, [mode]);

  const value = useMemo(() => ({ mode, expert: mode === 'expert', setMode }), [mode]);
  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>;
}

export function useViewMode() {
  return useContext(ViewModeContext);
}
