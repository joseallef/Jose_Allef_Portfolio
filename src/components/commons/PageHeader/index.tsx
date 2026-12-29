import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <header className="w-full pb-8 md:pb-12">
      <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground md:text-lg">{description}</p>
    </header>
  );
};
