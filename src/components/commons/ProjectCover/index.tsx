import type { Project } from '@content/home';
import Image from 'next/image';
import React from 'react';

interface ProjectCoverProps {
  cover: Project['cover'];
  title: string;
}

export const ProjectCover: React.FC<ProjectCoverProps> = ({ cover, title }) => {
  return (
    <div
      className="group relative aspect-4/3 w-full overflow-hidden rounded-3xl"
      style={{ backgroundColor: cover.color }}
    >
      <Image
        src={cover.desktop}
        alt={`Tela do ${title} no computador`}
        width={1400}
        height={875}
        sizes="(min-width: 768px) 45vw, 90vw"
        className="absolute left-[7%] top-[12%] h-auto w-[80%] rounded-lg shadow-2xl md:rounded-xl"
      />
      <Image
        src={cover.mobile}
        alt={`Tela do ${title} no celular`}
        width={500}
        height={1082}
        sizes="(min-width: 768px) 12vw, 25vw"
        className="absolute -bottom-[6%] right-[6%] h-auto w-[24%] rounded-xl border-4 border-neutral-900 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-3 md:rounded-2xl"
      />
    </div>
  );
};
