import { Section } from '@components/commons/Section';
import { TagList } from '@components/commons/TagList';
import { skills } from '@content/home';
import React from 'react';

export const Skills: React.FC = () => {
  return (
    <Section id="tecnologias" title="Tecnologias">
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt className="mb-3 font-semibold">{group}</dt>
            <dd>
              <TagList items={items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};
