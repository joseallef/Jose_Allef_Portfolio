import { Section } from '@components/commons/Section';
import { about } from '@content/home';
import React from 'react';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <p className="text-lg leading-relaxed text-muted-foreground">{about.text}</p>
        <ul className="space-y-5">
          {about.education.map((item) => (
            <li key={item.title}>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
