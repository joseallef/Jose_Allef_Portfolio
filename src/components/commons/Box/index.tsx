'use client'

import React, { ReactNode } from 'react';

interface WrapperMainProps {
  children?: ReactNode;
}

export const Box: React.FC<WrapperMainProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full justify-center m-0 p-0 bg-background text-foreground">
      <div className="flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
};
