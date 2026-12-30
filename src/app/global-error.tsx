'use client';

import { ErrorScreen } from '@components/screens/Error/ErrorScreen';
import { readTheme } from '@components/wrappers/context/theme';
import { useSyncExternalStore } from 'react';
import { fontVariables } from './fonts';
import './globals.css';

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

const subscribe = () => () => undefined;

// Usada quando o próprio layout falha, por isso monta a página inteira
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as const);

  return (
    <html lang="pt-BR" data-theme={theme} className={fontVariables} suppressHydrationWarning>
      <body>
        <title>Algo deu errado | José Allef</title>
        <main className="flex min-h-screen items-center justify-center px-4 py-12">
          <ErrorScreen error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
