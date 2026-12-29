import { Section } from '@components/commons/Section';
import { experience } from '@content/home';
import React from 'react';
import { ClientItem } from './ClientItem';

export const Experience: React.FC = () => {
  return (
    <Section id="experiencia" title="Experiência Profissional">
      <div className="mb-8 flex flex-col gap-1 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-xl font-bold tracking-tight md:text-2xl">{experience.role}</h3>
          <p className="mt-1 font-medium text-muted-foreground">{experience.company}</p>
        </div>
        <div className="text-sm text-muted-foreground md:text-right">
          <p>{experience.period}</p>
          <p>{experience.note}</p>
        </div>
      </div>

      <ol>
        {experience.clients.map((client) => (
          <ClientItem key={client.name} client={client} />
        ))}
      </ol>
    </Section>
  );
};
