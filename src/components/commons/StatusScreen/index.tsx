import React, { ReactNode } from 'react';

interface StatusScreenProps {
  scene: ReactNode;
  title: string;
  description: string;
  actions: ReactNode;
  children?: ReactNode;
}

export const StatusScreen: React.FC<StatusScreenProps> = ({ scene, title, description, actions, children }) => {
  return (
    <div className="flex w-full flex-col items-center text-center">
      {scene}
      <h1 className="mt-6 text-balance text-title">{title}</h1>
      <p className="mt-3 max-w-md text-balance text-lead text-muted-foreground">{description}</p>
      <div className="mb-10 mt-7 flex flex-wrap justify-center gap-3">{actions}</div>
      {children}
    </div>
  );
};
