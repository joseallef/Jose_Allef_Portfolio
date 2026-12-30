import TextLink from '@components/commons/Link';
import { ProjectCover } from '@components/commons/ProjectCover';
import type { Project } from '@content/home';
import React from 'react';

interface ProjectCardProps {
  project: Project;
  headingLevel?: 'h2' | 'h3';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, headingLevel: Heading = 'h3' }) => {
  return (
    <article>
      <ProjectCover cover={project.cover} title={project.title} />
      <Heading className="mt-6 text-2xl font-bold tracking-tight">{project.title}</Heading>
      <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="mt-2 flex gap-6">
        <TextLink href={project.link}>Visitar site</TextLink>
        {project.code && <TextLink href={project.code}>Ver código</TextLink>}
      </div>
    </article>
  );
};
