import { ButtonLink } from '@components/commons/Button';
import TextLink from '@components/commons/Link';
import { profile } from '@content/home';
import Image from 'next/image';
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="grid w-full items-center gap-8 pb-16 pt-2 md:grid-cols-[1fr_auto] md:gap-12 md:pb-28 md:pt-10">
      <Image
        src="/image/foto-perfil.jpeg"
        alt="Foto de José Allef"
        width={512}
        height={512}
        priority
        sizes="(min-width: 1024px) 288px, (min-width: 768px) 224px, 96px"
        className="h-24 w-24 rounded-full object-cover md:order-last md:h-56 md:w-56 lg:h-72 lg:w-72"
      />
      <div>
        <p className="text-lg font-medium text-muted-foreground md:text-xl">{profile.name}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
          {profile.role}
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground md:text-lg">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ButtonLink href="/projects">Ver projetos</ButtonLink>
          <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          <TextLink href={profile.github}>GitHub</TextLink>
        </div>
      </div>
    </section>
  );
};
