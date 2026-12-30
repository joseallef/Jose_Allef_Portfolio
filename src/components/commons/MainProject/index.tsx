import { mainProject as project } from '@content/home';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface MainProjectProps {
  headingLevel?: 'h2' | 'h3';
  // Para páginas em que o projeto aparece logo no topo
  eagerImages?: boolean;
}

export const MainProject: React.FC<MainProjectProps> = ({ headingLevel: Heading = 'h3', eagerImages = false }) => {
  return (
    <article className="group grid w-full grid-cols-1 overflow-hidden rounded-3xl bg-[#05392d] text-white lg:grid-cols-[5fr_6fr]">
      <div className="flex flex-col items-start p-6 pt-8 sm:p-10 lg:justify-center lg:py-16 lg:pl-14">
        <Heading className="text-title">{project.title}</Heading>
        <p className="mt-3 text-lead text-emerald-200">{project.tagline}</p>
        <p className="mt-5 max-w-md leading-relaxed text-emerald-50/90">{project.description}</p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-emerald-200/90">{project.stack.join(', ')}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 max-w-full flex-wrap items-center gap-x-2 rounded-3xl bg-white px-6 py-2 text-sm font-semibold text-[#05392d] transition duration-200 hover:bg-emerald-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Visitar o Lugar Certo
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
            sizes="(min-width: 1024px) 300px, 45vw"
            loading={eagerImages ? 'eager' : 'lazy'}
            className={`absolute h-auto rounded-[1.75rem] border-4 border-neutral-900 shadow-2xl transition-transform duration-500 ease-out md:rounded-[2.25rem] ${screen.position}`}
          />
        ))}
      </div>
    </article>
  );
};
