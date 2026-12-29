import TextLink from '@components/commons/Link';
import { TagList } from '@components/commons/TagList';
import type { Project } from '@content/home';
import Image from 'next/image';
import React from 'react';

interface ProjectCardProps {
  project: Project;
  headingLevel?: 'h2' | 'h3';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, headingLevel: Heading = 'h3' }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border">
      <Image
        src={project.image}
        alt={project.alt}
        width={1200}
        height={675}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="h-auto w-full border-b border-border"
      />
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <Heading className="text-xl font-bold tracking-tight">{project.title}</Heading>
        <p className="leading-relaxed text-muted-foreground">{project.description}</p>
        <TagList items={project.stack} />
        <div className="mt-auto flex gap-5 pt-1">
          <TextLink href={project.link}>Visitar site</TextLink>
          {project.code && <TextLink href={project.code}>Ver código</TextLink>}
        </div>
      </div>
    </article>
  );
};
