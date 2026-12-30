import TextLink from '@components/commons/Link';
import { IUserGit } from '@services/types';
import Image from 'next/image';
import React from 'react';

interface ProfileProps {
  user: IUserGit;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="flex items-center gap-4">
      <Image
        src={user.avatar_url}
        alt=""
        width={128}
        height={128}
        className="h-16 w-16 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 wrap-anywhere">
        <p className="font-semibold">
          @{user.login}
          <span className="font-normal text-muted-foreground">, {user.followers} seguidores</span>
        </p>
        <TextLink href={user.html_url}>Ver perfil no GitHub</TextLink>
      </div>
    </div>
  );
};
