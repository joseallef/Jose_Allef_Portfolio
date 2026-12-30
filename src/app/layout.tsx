import { themeColors, themeScript } from '@components/wrappers/context/theme';
import { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { getShareMetadata } from '@content/metadata';
import { SITE_URL } from '@content/site';
import { fontVariables } from './fonts';
import './globals.css';
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'José Allef | Desenvolvedor Full Stack com foco em front-end',
    template: '%s | José Allef'
  },
  description: 'Portfólio de José Allef, desenvolvedor full stack com foco em front-end. React, Next.js e TypeScript em projetos para a ALESP, o Governo de São Paulo e o setor de energia.',
  keywords: ['José Allef', 'Desenvolvedor Full Stack', 'Desenvolvedor Front-end', 'React', 'Next.js', 'TypeScript', 'React Native', 'Node.js', 'São Paulo'],
  authors: [{ name: 'José Allef', url: SITE_URL }],
  creator: 'José Allef',
  ...getShareMetadata({
    title: 'José Allef | Desenvolvedor Full Stack com foco em front-end',
    description: 'Conheça meus projetos e minha experiência com React, Next.js e TypeScript.',
    path: '/',
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'o-4RJTK3w1ZFzWZYYw3tx0YEYVJJMGn2-r7cW14pYwY', // Mantendo o ID original
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="pt-BR" data-theme="dark" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
