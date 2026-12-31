import { ButtonLink } from '@components/commons/Button';
import TextLink from '@components/commons/Link';
import { profile } from '@content/home';
import Image from 'next/image';
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="grid w-full grid-cols-1 items-center gap-8 pb-16 pt-2 md:grid-cols-[1fr_auto] md:gap-12 md:pb-28 md:pt-10">
      <Image
        src="/image/foto-perfil.jpeg"
        alt="Foto de José Allef"
        width={512}
        height={512}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 288px, (min-width: 768px) 224px, 128px"
        className="animate-rise h-32 w-32 justify-self-center rounded-full object-cover md:order-last md:h-56 md:w-56 lg:h-72 lg:w-72"
      />
      <div className="animate-rise">
        <p className="text-center text-lead text-muted-foreground md:text-left">{profile.name}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-display">
          {profile.role}
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted-foreground">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ButtonLink href="/projects">Ver projetos</ButtonLink>
          <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          <TextLink href={profile.github}>GitHub</TextLink>
        </div>
      </div>
    </section>
  );
};
