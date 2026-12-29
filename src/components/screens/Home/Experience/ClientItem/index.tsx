import { TagList } from '@components/commons/TagList';
import type { Client } from '@content/home';
import { Check } from 'lucide-react';
import React from 'react';

interface ClientItemProps {
  client: Client;
}

export const ClientItem: React.FC<ClientItemProps> = ({ client }) => {
  const { name, detail, period, current, description, highlights, stack } = client;

  return (
    <li className="group relative pb-8 pl-7 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-x-14 md:pb-6 md:pl-0">
      {/* Linha e ponto da linha do tempo */}
      <span
        className="absolute bottom-0 left-[7px] top-3 w-0.5 bg-primary/30 group-last:hidden md:-bottom-8 md:left-[12.65rem] md:top-8"
        aria-hidden="true"
      />
      <span
        className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 border-primary ring-4 ring-background md:left-[12.25rem] md:top-7 ${
          current ? 'bg-primary' : 'bg-background'
        }`}
        aria-hidden="true"
      />

      <p
        className={`text-sm font-semibold md:pt-6 md:text-right ${
          current ? 'text-link' : 'text-muted-foreground'
        }`}
      >
        {period}
      </p>

      <div
        className={`mt-2 rounded-2xl border p-5 md:mt-0 md:p-6 ${
          current ? 'border-primary/60 bg-primary/5' : 'border-border'
        }`}
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_15rem] lg:gap-10">
          <div>
            <h4 className="text-lg font-bold leading-snug md:text-xl">{name}</h4>
            <p className="text-sm text-muted-foreground">{detail}</p>
            <p className="mt-3 leading-relaxed">{description}</p>

            {highlights && (
              <ul className="mt-3 space-y-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="empty:hidden lg:pt-1">
            {stack.length > 0 && <TagList items={stack} />}
          </div>
        </div>
      </div>
    </li>
  );
};
