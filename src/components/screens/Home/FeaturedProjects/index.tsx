import TextLink from '@components/commons/Link';
import { Section } from '@components/commons/Section';
import { otherProjects } from '@content/home';
import React from 'react';
import { MainProject } from '@components/commons/MainProject';
import { ProjectCard } from '@components/commons/ProjectCard';

export const FeaturedProjects: React.FC = () => {
  return (
    <Section id="projetos" title="Projetos em destaque">
      <MainProject />

      <div className="my-6 grid gap-6 md:grid-cols-2">
        {otherProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <TextLink href="/projects">Ver todos os projetos</TextLink>
    </Section>
  );
};
