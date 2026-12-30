import TextLink from '@components/commons/Link';
import { ICmsProject } from '@services/cms/type';
import Image from 'next/image';
import React from 'react';

interface StudyProjectItemProps {
  project: ICmsProject;
}

export const StudyProjectItem: React.FC<StudyProjectItemProps> = ({ project }) => {
  const { title, description, link, img } = project;

  return (
    <li className="grid grid-cols-[6.5rem_1fr] items-start gap-x-5 py-6 md:grid-cols-[13rem_1fr_auto] md:items-center md:gap-x-10 md:py-8">
      <div className="row-span-2 aspect-4/3 overflow-hidden rounded-xl bg-muted md:row-span-1 md:aspect-video md:rounded-2xl">
        {img[0] && (
          <Image
            src={img[0].url}
            alt=""
            width={416}
            height={234}
            sizes="(min-width: 768px) 208px, 104px"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div>
        <h3 className="text-lg font-bold tracking-tight md:text-2xl">{title}</h3>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
      </div>
      <TextLink href={link}>Visitar site</TextLink>
    </li>
  );
};
