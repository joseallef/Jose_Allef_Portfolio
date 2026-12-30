import React from 'react';

interface SectionTitleProps {
  id?: string;
  children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ id, children }) => {
  return (
    <h2 id={id} className="mb-8 text-heading md:mb-10">
      {children}
    </h2>
  );
};

export default SectionTitle;
