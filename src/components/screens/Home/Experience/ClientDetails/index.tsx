import type { Client } from '@content/home';
import React from 'react';

interface ClientDetailsProps {
  client: Client;
}

export const ClientDetails: React.FC<ClientDetailsProps> = ({ client }) => {
  const { description, highlights, stack } = client;

  return (
    <div className="max-w-2xl space-y-3 pt-3 leading-relaxed">
      <p>{description}</p>
      {highlights && (
        <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-muted-foreground/60">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {stack.length > 0 && <p className="text-sm text-muted-foreground">Tecnologias: {stack.join(', ')}</p>}
    </div>
  );
};
