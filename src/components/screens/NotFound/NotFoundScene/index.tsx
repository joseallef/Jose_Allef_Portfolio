'use client';

import { Robot } from '@components/commons/Robot';
import { Bug } from 'lucide-react';
import React, { CSSProperties, useState } from 'react';

const MAX_BUGS = 8;
const digitStyles = 'text-[min(37.5vw,clamp(7.5rem,34vw,17rem))] font-semibold leading-none tracking-tighter';

const getMessage = (bugs: number) => {
  if (bugs === 1) return 'Tem um bug andando por aqui. Clique nele para corrigir.';
  if (bugs >= MAX_BUGS) return 'Melhor parar por aqui. Se está funcionando, não mexe.';
  return `Bug corrigido. Agora são ${bugs}.`;
};

// Espalha os bugs pela linha sem repetir a posição
const getStart = (index: number) => (0.2 + index * 0.618) % 1;

export const NotFoundScene: React.FC = () => {
  const [bugs, setBugs] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const isFull = bugs >= MAX_BUGS;

  return (
    <div className="w-full max-w-3xl">
      <div className="flex items-center justify-center gap-1 sm:gap-3" aria-hidden="true">
        <span className={digitStyles}>4</span>
        <Robot mood="lost" className="w-[min(32.5vw,clamp(6.5rem,29vw,14.5rem))] shrink-0" />
        <span className={digitStyles}>4</span>
      </div>

      <div data-paused={isPaused} className="bug-track relative h-11 border-b-2 border-border">
        {Array.from({ length: bugs }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setBugs((count) => Math.min(count + 1, MAX_BUGS))}
            aria-label={`Corrigir bug ${index + 1}`}
            aria-disabled={isFull}
            style={{ '--start': getStart(index) } as CSSProperties}
            className="bug absolute -bottom-1 left-0 flex h-11 w-11 items-center justify-center rounded-full text-link focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Bug className="bug-icon h-7 w-7" aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="mt-3 text-balance text-sm text-muted-foreground" role="status">{getMessage(bugs)}</p>
      <button
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
        className="min-h-11 rounded-sm px-2 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:hidden"
      >
        {isPaused ? 'Continuar animação' : 'Pausar animação'}
      </button>
    </div>
  );
};
