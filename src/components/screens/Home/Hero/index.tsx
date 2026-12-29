import { ButtonLink } from '@components/commons/Button';
import TextLink from '@components/commons/Link';
import { profile } from '@content/home';
import Image from 'next/image';
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="flex w-full pb-10 md:items-center md:justify-between md:gap-12 md:pb-20">
      <div className="max-w-2xl">
        <div className="mb-5 flex items-center gap-4 md:mb-3">
          <Image
            src="/image/foto-perfil.jpeg"
            alt="Foto de José Allef"
            width={128}
            height={128}
            className="h-16 w-16 rounded-full object-cover md:hidden"
          />
          <div>
            <p className="text-lg font-semibold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.location}</p>
          </div>
        </div>
        <h1 className="text-balance text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {profile.role}
        </h1>
        <p className="mt-4 max-w-xl text-base md:mt-5 md:text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>

        <div className="mt-6 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href="#projetos">Ver projetos</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Contato</ButtonLink>
          </div>
          <div className="flex gap-5">
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
            <TextLink href={profile.github}>GitHub</TextLink>
          </div>
        </div>
      </div>

      <Image
        src="/image/foto-perfil.jpeg"
        alt="Foto de José Allef"
        width={320}
        height={320}
        className="hidden h-72 w-72 shrink-0 rounded-full border-4 border-primary/20 object-cover shadow-2xl md:block lg:h-80 lg:w-80"
      />
    </section>
  );
};
