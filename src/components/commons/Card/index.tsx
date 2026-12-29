'use client'

import { ICms } from '@services/cms/type';
import { useModal } from 'hooks/Modal';
import { CardContainer } from './Container';

export default function Card({ allPageProjects }: ICms) {
  const { openModal } = useModal();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 w-full max-w-7xl">
      {allPageProjects?.map((project) => (
        <div
          key={project.title}
          onClick={() => openModal(project)}
          className="w-full"
        >
          <CardContainer>
            <div className="w-full aspect-video overflow-hidden">
              <img
                src={project.img[0].url}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="w-full p-4">
              <h3 className="text-lg font-semibold tracking-tight text-center">
                {project.title}
              </h3>
            </div>
          </CardContainer>
        </div>
      ))}
    </div>
  );
}
