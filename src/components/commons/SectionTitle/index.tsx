import React from 'react';

interface SectionTitleProps {
  id?: string;
  children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ id, children }) => {
  return (
    <h2 id={id} className="mb-8 text-3xl font-bold tracking-tight md:mb-12 md:text-5xl">
      {children}
    </h2>
  );
};

export default SectionTitle;
