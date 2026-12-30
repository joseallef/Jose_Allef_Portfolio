'use client';

import { Box } from '@components/commons/Box';
import Footer from '@components/commons/Footer';
import Header from '@components/commons/Header';
import { ThemeGlobalApp } from '@components/wrappers/context';
import React from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeGlobalApp>
      <Box>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-60 focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-background"
        >
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
      </Box>
    </ThemeGlobalApp>
  );
}
