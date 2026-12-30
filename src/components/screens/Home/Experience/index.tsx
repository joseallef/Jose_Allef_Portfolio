import { Section } from '@components/commons/Section';
import { experience } from '@content/home';
import React from 'react';
import { ClientItem } from './ClientItem';

export const Experience: React.FC = () => {
  return (
    <Section id="experiencia" title="Experiência">
      <div className="mb-10 md:mb-14">
        <h3 className="text-xl font-bold tracking-tight md:text-2xl">{experience.role}</h3>
        <p className="mt-1 text-muted-foreground">
          {experience.company}, {experience.period}
        </p>
        <p className="mt-1 text-muted-foreground">{experience.note}</p>
      </div>

      <ol>
        {experience.clients.map((client) => (
          <ClientItem key={client.name} client={client} />
        ))}
      </ol>
    </Section>
  );
};
