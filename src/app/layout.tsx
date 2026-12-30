import { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Roboto_Mono } from 'next/font/google';
import { ReactNode } from "react";
import { SITE_URL } from '@content/site';
import './globals.css';
import { Providers } from "./providers";
import { cookies } from "next/headers";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
});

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
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    title: 'José Allef | Desenvolvedor Full Stack com foco em front-end',
    description: 'Conheça meus projetos e minha experiência com React, Next.js e TypeScript.',
    siteName: 'José Allef Portfólio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'José Allef | Desenvolvedor Full Stack com foco em front-end',
    description: 'Conheça meus projetos e minha experiência com React, Next.js e TypeScript.',
  },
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

export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const cookieStore = await cookies();
  const savedTheme = cookieStore.get('theme')?.value;
  const theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : undefined;

  return (
    <html lang="pt-BR" data-theme={theme ?? 'dark'} className={`${inter.variable} ${bricolage.variable} ${robotoMono.variable}`}>
      <body>
        <Providers theme={theme}>
          {children}
        </Providers>
      </body>
    </html>
  )
}
