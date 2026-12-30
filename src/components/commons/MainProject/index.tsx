import { mainProject as project } from '@content/home';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface MainProjectProps {
  headingLevel?: 'h2' | 'h3';
}

export const MainProject: React.FC<MainProjectProps> = ({ headingLevel: Heading = 'h3' }) => {
  return (
    <article className="grid w-full overflow-hidden rounded-3xl bg-[#05392d] text-white lg:grid-cols-[5fr_6fr]">
      <div className="flex flex-col items-start p-6 pt-8 sm:p-10 lg:justify-center lg:py-16 lg:pl-14">
        <Heading className="text-4xl font-bold tracking-tight md:text-6xl">{project.title}</Heading>
        <p className="mt-3 text-lg font-medium text-emerald-200 md:text-xl">{project.tagline}</p>
        <p className="mt-5 max-w-md leading-relaxed text-emerald-50/90">{project.description}</p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-emerald-200/90">{project.stack.join(', ')}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#05392d] transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Visitar o Lugar Certo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      </div>

      <div className="relative h-88 sm:h-120 lg:h-160">
        {project.screens.map((screen) => (
          <Image
            key={screen.name}
            src={`/image/projects/lugar-certo-${screen.name}-light.webp`}
            alt={screen.alt}
            width={740}
            height={1648}
            sizes="(min-width: 1024px) 300px, 55vw"
            className={`absolute h-auto rounded-[1.75rem] border-4 border-neutral-900 shadow-2xl md:rounded-[2.25rem] ${screen.position}`}
          />
        ))}
      </div>
    </article>
  );
};
