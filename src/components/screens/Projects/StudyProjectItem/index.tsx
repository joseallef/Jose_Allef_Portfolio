import TextLink from '@components/commons/Link';
import { ICmsProject } from '@services/cms/type';
import Image from 'next/image';
import React from 'react';

interface StudyProjectItemProps {
  project: ICmsProject;
}

const isGithubLink = (url: string) => /^https?:\/\/(www\.)?github\.com\//i.test(url);

export const StudyProjectItem: React.FC<StudyProjectItemProps> = ({ project }) => {
  const { title, description, link, imageUrl } = project;

  return (
    <li className="grid grid-cols-[min(6.5rem,36%)_minmax(0,1fr)] items-start gap-x-5 py-6 md:grid-cols-[13rem_1fr_auto] md:items-center md:gap-x-10 md:py-8">
      <div className="relative row-span-2 aspect-4/3 overflow-hidden rounded-xl bg-muted md:row-span-1 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-foreground/10 md:aspect-video md:rounded-2xl">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt=""
            width={416}
            height={234}
            sizes="(min-width: 768px) 208px, 104px"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div>
        <h3 className="text-item">{title}</h3>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
      </div>
      <TextLink href={link}>{isGithubLink(link) ? 'Ver código' : 'Visitar site'}</TextLink>
    </li>
  );
};
