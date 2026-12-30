import { Button } from '@components/commons/Button';
import { Robot } from '@components/commons/Robot';
import React from 'react';

interface EmptySearchProps {
  term: string;
  onClear: () => void;
}

const MAX_LENGTH = 24;

export const EmptySearch: React.FC<EmptySearchProps> = ({ term, onClear }) => {
  const shortTerm = term.length > MAX_LENGTH ? `${term.slice(0, MAX_LENGTH)}...` : term;

  return (
    <div className="flex flex-col items-center border-t border-border px-2 pt-12 text-center md:pt-16">
      <Robot mood="searching" className="w-32 md:w-40" />
      <p className="mt-8 max-w-full text-balance text-heading wrap-anywhere">Nada com &quot;{shortTerm}&quot;</p>
      <p className="mb-7 mt-2 max-w-md text-balance text-muted-foreground">
        Procurei até dentro da node_modules, e olha que lá tem de tudo.
      </p>
      <Button variant="outline" onClick={onClear}>
        Limpar busca
      </Button>
    </div>
  );
};
