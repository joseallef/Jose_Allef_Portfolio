import { Section } from '@components/commons/Section';
import { about, skills } from '@content/home';
import React from 'react';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{about.text}</p>
          <ul className="mt-8 space-y-4">
            {about.education.map((item) => (
              <li key={item.title}>
                <p className="font-semibold">{item.title}</p>
                <p className="text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <dl className="divide-y divide-border border-y border-border lg:self-start">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-semibold">{group}</dt>
              <dd className="leading-relaxed text-muted-foreground">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
};
