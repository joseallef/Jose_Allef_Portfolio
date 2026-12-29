import React from 'react';

interface SectionTitleProps {
  id?: string;
  children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ id, children }) => {
  return (
    <h2 id={id} className="mb-6 text-2xl font-bold tracking-tight md:mb-10 md:text-3xl">
      {children}
      <span className="mt-3 block h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
    </h2>
  );
};

export default SectionTitle;
