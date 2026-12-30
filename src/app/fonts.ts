import { Roboto_Mono, Schibsted_Grotesk } from 'next/font/google';

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

// Usada só no terminal das telas de erro
const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
  preload: false,
});

export const fontVariables = `${schibsted.variable} ${robotoMono.variable}`;
