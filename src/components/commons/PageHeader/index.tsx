import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <header className="w-full pb-8 md:pb-12">
      <h1 className="text-title">{title}</h1>
      <p className="mt-3 max-w-2xl text-lead text-muted-foreground">{description}</p>
    </header>
  );
};
