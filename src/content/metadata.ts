import type { Metadata } from 'next';

interface PageInfo {
  title: string;
  description: string;
  path: string;
}

// Gerada em app/opengraph-image.tsx; o openGraph de cada página substitui o do layout, então precisa repetir a imagem
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'José Allef, desenvolvedor' };

// Dados do cartão que aparece quando o link é compartilhado
export const getShareMetadata = ({ title, description, path }: PageInfo): Metadata => ({
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'José Allef Portfólio',
    url: path,
    title,
    description,
    images: [image],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
});

export const getPageMetadata = ({ title, description, path }: PageInfo): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  ...getShareMetadata({ title: `${title} | José Allef`, description, path }),
});
