'use client';

import { usePathname } from 'next/navigation';
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { applyTheme, DARK_QUERY, readTheme, saveTheme, type Theme } from './theme';

type IContextType = {
  themeApp: Theme;
  toggleTheme: () => void;
};

export const ThemeApp = createContext<IContextType>({
  themeApp: 'dark',
  toggleTheme: () => { },
});

const subscribeToDevice = (onChange: () => void) => {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const getServerTheme = (): Theme => 'dark';

export function ThemeGlobalApp({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Escolha feita nesta visita; sem ela, usa a salva ou o tema do dispositivo
  const [chosenTheme, setChosenTheme] = useState<Theme>();
  const initialTheme = useSyncExternalStore(subscribeToDevice, readTheme, getServerTheme);
  const themeApp = chosenTheme ?? initialTheme;

  const toggleTheme = useCallback(() => {
    const newTheme: Theme = themeApp === 'dark' ? 'light' : 'dark';
    saveTheme(newTheme);
    applyTheme(newTheme);
    setChosenTheme(newTheme);
  }, [themeApp]);

  // Ao trocar de página, o Next recria a cor da barra do navegador
  useEffect(() => {
    applyTheme(themeApp);
  }, [themeApp, pathname]);

  const value = useMemo(() => ({ themeApp, toggleTheme }), [themeApp, toggleTheme]);

  return (
    <ThemeApp.Provider value={value}>
      {children}
    </ThemeApp.Provider>
  );
}
