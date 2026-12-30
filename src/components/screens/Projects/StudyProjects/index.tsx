import { Section } from '@components/commons/Section';
import { ICmsProject } from '@services/cms/type';
import React from 'react';
import { StudyProjectItem } from '../StudyProjectItem';

interface StudyProjectsProps {
  projects: ICmsProject[];
}

export const StudyProjects: React.FC<StudyProjectsProps> = ({ projects }) => {
  return (
    <Section id="estudo" title="Projetos de estudo">
      <ul className="divide-y divide-border border-y border-border">
        {projects.map((project) => (
          <StudyProjectItem key={project.title} project={project} />
        ))}
      </ul>
    </Section>
  );
};
