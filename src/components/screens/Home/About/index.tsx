import { Section } from '@components/commons/Section';
import { about, skills } from '@content/home';
import React from 'react';

export const About: React.FC = () => {
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <div className="max-w-[38rem] space-y-6">
          <p className="text-item font-medium leading-relaxed">{about.intro}</p>
          {about.story.map((paragraph) => (
            <p key={paragraph} className="text-lead leading-[1.7] text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="mb-5 text-item">Tecnologias</h3>
            <dl className="divide-y divide-border border-y border-border">
              {skills.map(({ group, items }) => (
                <div key={group} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{group}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-5 text-item">Formação</h3>
            <ul className="divide-y divide-border border-y border-border">
              {about.education.map(({ title, detail }) => (
                <li key={title} className="py-4">
                  <p className="font-semibold">{title}</p>
                  <p className="text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};
