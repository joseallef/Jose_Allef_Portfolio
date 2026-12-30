'use client';

import { Terminal } from '@components/commons/Terminal';
import { usePathname } from 'next/navigation';
import React, { useSyncExternalStore } from 'react';

const MAX_LENGTH = 24;

const subscribe = () => () => undefined;

export const PathTerminal: React.FC = () => {
  const pathname = usePathname();
  // O HTML da 404 é um só para todos os endereços: o caminho certo só é conhecido no navegador
  const isInBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  const shortPath = pathname.length > MAX_LENGTH ? `${pathname.slice(0, MAX_LENGTH)}...` : pathname;
  const path = isInBrowser ? shortPath : '...';

  return (
    <Terminal
      lines={[
        { type: 'command', text: `cd ${path}` },
        { type: 'output', text: 'cd: essa pasta não existe' },
        { type: 'command', text: 'git blame' },
        { type: 'output', text: 'José Allef: "na minha máquina funciona"' },
      ]}
    />
  );
};
