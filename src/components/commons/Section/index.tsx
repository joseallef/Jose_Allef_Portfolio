import React, { ReactNode } from 'react';
import SectionTitle from '../SectionTitle';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="w-full scroll-mt-20 py-10 md:py-16"
    >
      <SectionTitle id={titleId}>{title}</SectionTitle>
      {children}
    </section>
  );
};
