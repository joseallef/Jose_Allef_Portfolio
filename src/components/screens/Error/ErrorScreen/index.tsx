'use client';

import { Button } from '@components/commons/Button';
import { Robot } from '@components/commons/Robot';
import { StatusScreen } from '@components/commons/StatusScreen';
import { Terminal } from '@components/commons/Terminal';
import React, { useEffect, useTransition } from 'react';

interface ErrorScreenProps {
  error: unknown;
  retry: () => void;
}

const PAGE_TITLE = 'Algo deu errado | José Allef';

const getDigest = (error: unknown) =>
  error instanceof Error && 'digest' in error && typeof error.digest === 'string' ? error.digest : null;

// Recarrega o site inteiro, para sair do erro mesmo quando o layout falhou
const goHome = () => {
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign('/');
};

export const ErrorScreen: React.FC<ErrorScreenProps> = ({ error, retry }) => {
  const [isPending, startTransition] = useTransition();
  const digest = getDigest(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Troca o título da aba e devolve o anterior quando a página se recupera
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      if (document.title === PAGE_TITLE) document.title = previousTitle;
    };
  }, []);

  const handleRetry = () => {
    if (!isPending) startTransition(() => retry());
  };

  return (
    <StatusScreen
      scene={<Robot mood="broken" className="w-40 md:w-52" />}
      title="Algo deu errado"
      description="O problema foi aqui no site, não foi você. Tente de novo ou volte para o início."
      actions={
        <>
          <Button aria-disabled={isPending} onClick={handleRetry}>
            {isPending ? 'Tentando...' : 'Tentar de novo'}
          </Button>
          <Button variant="outline" onClick={goHome}>
            Voltar para o início
          </Button>
        </>
      }
    >
      <Terminal
        lines={[
          { type: 'command', text: 'npm run pagina' },
          { type: 'output', text: digest ? `erro ${digest}: algo quebrou` : 'erro: algo quebrou' },
          { type: 'command', text: 'git commit -m "agora vai"' },
        ]}
      />
    </StatusScreen>
  );
};
