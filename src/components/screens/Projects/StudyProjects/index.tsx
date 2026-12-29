import TextLink from '@components/commons/Link';
import { Section } from '@components/commons/Section';
import { ICmsProject } from '@services/cms/type';
import Image from 'next/image';
import React from 'react';

interface StudyProjectsProps {
  projects: ICmsProject[];
}

export const StudyProjects: React.FC<StudyProjectsProps> = ({ projects }) => {
  return (
    <Section id="estudo" title="Projetos de estudo">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, description, link, img }) => (
          <li key={title} className="flex flex-col overflow-hidden rounded-2xl border border-border">
            {img[0] && (
              <Image
                src={img[0].url}
                alt={`Tela do projeto ${title}`}
                width={640}
                height={360}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-video w-full border-b border-border object-cover object-top"
              />
            )}
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-lg font-bold tracking-tight">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-auto">
                <TextLink href={link}>Visitar site</TextLink>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
