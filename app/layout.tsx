import type { Metadata } from 'next';
import { Archivo_Black, IBM_Plex_Mono, Source_Sans_3 } from 'next/font/google';
import './globals.css';

const display = Archivo_Black({ variable: '--font-display', subsets: ['latin'], weight: '400' });
const body = Source_Sans_3({ variable: '--font-body', subsets: ['latin'] });
const mono = IBM_Plex_Mono({ variable: '--font-mono', subsets: ['latin'], weight: ['500', '600'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://votamota-info.ferran-fompi.chatgpt.site'),
  title: 'Votamota — Un motivo para votar',
  description: 'Datos, historia y partidos que promueven la regulación del cannabis en los países de habla hispana.',
  openGraph: {
    title: 'Votamota — Un motivo para votar',
    description: 'Datos, historia y partidos que promueven la regulación del cannabis en los países de habla hispana.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Votamota — Un motivo para votar' }],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Votamota — Un motivo para votar',
    description: 'Datos, historia y partidos que promueven la regulación del cannabis en los países de habla hispana.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
