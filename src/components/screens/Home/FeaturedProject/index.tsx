import TextLink from '@components/commons/Link';
import { MainProject } from '@components/commons/MainProject';
import { Section } from '@components/commons/Section';
import React from 'react';

export const FeaturedProject: React.FC = () => {
  return (
    <Section id="projeto-em-destaque" title="Projeto em destaque">
      <MainProject />

      <div className="mt-6">
        <TextLink href="/projects">Ver todos os projetos</TextLink>
      </div>
    </Section>
  );
};
