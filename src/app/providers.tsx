'use client';

import { Box } from '@components/commons/Box';
import Footer from '@components/commons/Footer';
import Header from '@components/commons/Header';
import { ThemeGlobalApp, type Theme } from '@components/wrappers/context';
import React from 'react';

export function Providers({ children, theme }: { children: React.ReactNode, theme?: Theme }) {
  return (
    <ThemeGlobalApp initialTheme={theme}>
      <Box>
        <Header />
        {children}
        <Footer />
      </Box>
    </ThemeGlobalApp>
  );
}
