'use client';

import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

export type Theme = 'dark' | 'light';

type IContextType = {
  themeApp: Theme;
  toggleTheme: () => void;
};

const THEME_COOKIE_MAX_AGE = 30 * 24 * 60 * 60;
const DARK_QUERY = '(prefers-color-scheme: dark)';

export const ThemeApp = createContext<IContextType>({
  themeApp: 'dark',
  toggleTheme: () => { },
});

const subscribeToDevice = (onChange: () => void) => {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const getDeviceTheme = (): Theme =>
  window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';

const getServerTheme = (): Theme => 'dark';

export function ThemeGlobalApp({ children, initialTheme }: { children: React.ReactNode, initialTheme?: Theme }) {
  // Escolha explícita do usuário; sem ela, segue o tema do dispositivo
  const [chosenTheme, setChosenTheme] = useState<Theme | undefined>(initialTheme);
  const deviceTheme = useSyncExternalStore(subscribeToDevice, getDeviceTheme, getServerTheme);
  const themeApp = chosenTheme ?? deviceTheme;

  const toggleTheme = useCallback(() => {
    const newTheme: Theme = themeApp === 'dark' ? 'light' : 'dark';
    document.cookie = `theme=${newTheme}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; samesite=lax`;
    setChosenTheme(newTheme);
  }, [themeApp]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeApp);
  }, [themeApp]);

  const value = useMemo(() => ({ themeApp, toggleTheme }), [themeApp, toggleTheme]);

  return (
    <ThemeApp.Provider value={value}>
      {children}
    </ThemeApp.Provider>
  );
}
