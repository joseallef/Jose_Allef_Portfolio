import type { Client } from '@content/home';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { ClientDetails } from '../ClientDetails';
import { SecretTitle } from '../SecretTitle';

interface ClientItemProps {
  client: Client;
}

export const ClientItem: React.FC<ClientItemProps> = ({ client }) => {
  const { name, detail, period, current, collapsed, secret } = client;

  const heading = (
    <div className="min-w-0">
      {secret && <SecretTitle />}
      <h4 className={secret ? 'mt-4 text-item' : 'text-item'}>{name}</h4>
      <p className="text-muted-foreground">{detail}</p>
    </div>
  );

  return (
    <li
      className={`group/item relative pl-8 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-x-20 md:pl-0 ${
        collapsed ? 'pb-6' : 'pb-12 md:pb-16'
      }`}
    >
      {/* Linha e ponto da linha do tempo */}
      <span
        className="absolute bottom-0 left-[7px] top-3 w-px bg-border group-last/item:hidden md:-bottom-2 md:left-[13.5rem]"
        aria-hidden="true"
      />
      <span
        className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 ring-4 ring-background md:left-[calc(13.5rem-7px)] ${
          current ? 'border-primary bg-primary' : 'border-muted-foreground bg-background'
        }`}
        aria-hidden="true"
      />

      <p className={`pb-2 text-sm font-medium md:pt-1 ${current ? 'text-foreground' : 'text-muted-foreground'}`}>
        {period}
      </p>

      {collapsed ? (
        <details className="group/details">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {heading}
            <ChevronDown
              className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open/details:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ClientDetails client={client} />
        </details>
      ) : (
        <div>
          {heading}
          <ClientDetails client={client} />
        </div>
      )}
    </li>
  );
};
