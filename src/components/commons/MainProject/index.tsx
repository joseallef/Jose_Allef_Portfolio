import TextLink from '@components/commons/Link';
import { TagList } from '@components/commons/TagList';
import { mainProject as project } from '@content/home';
import React from 'react';
import { PhoneScreen } from '../PhoneScreen';

interface MainProjectProps {
  headingLevel?: 'h2' | 'h3';
}

export const MainProject: React.FC<MainProjectProps> = ({ headingLevel: Heading = 'h3' }) => {
  return (
    <article className="grid items-center gap-6 overflow-hidden rounded-2xl border border-border bg-secondary p-5 md:gap-10 md:p-10 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-4 md:gap-5">
        <div>
          <Heading className="text-2xl font-bold tracking-tight md:text-3xl">{project.title}</Heading>
          <p className="mt-1 text-base font-medium text-muted-foreground">{project.tagline}</p>
        </div>
        <p className="leading-relaxed">{project.description}</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-link">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <TagList items={project.stack} />
        <TextLink href={project.link}>Visitar o Lugar Certo</TextLink>
      </div>

      <div className="-order-1 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:items-center sm:overflow-visible sm:px-0 lg:order-none">
        {project.screens.map((screen, index) => (
          <PhoneScreen key={screen.name} {...screen} className={index === 1 ? 'order-first sm:order-none' : 'sm:mt-8'} />
        ))}
      </div>
    </article>
  );
};
