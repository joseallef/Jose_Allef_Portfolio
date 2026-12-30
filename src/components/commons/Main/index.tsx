import React, { ReactNode } from 'react';

interface WrapperMainProps {
  children?: ReactNode;
}

export const WrapperMain: React.FC<WrapperMainProps> = ({ children }) => {
  return (
    <main id="conteudo" tabIndex={-1} className="outline-none flex w-full flex-col items-center justify-center pb-10 pt-6 md:py-16">
      {children}
    </main>
  );
};
