import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Nano Banana 2 — Prompt Optimizer',
  description:
    'Transformez une idée simple en prompt ultra-optimisé pour Nano Banana 2 / Gemini. 100% gratuit, client-side, prêt à copier-coller.',
  openGraph: {
    title: 'Nano Banana 2 — Prompt Optimizer',
    description:
      'Optimisez vos prompts pour la génération d\'images IA. Mathématiques optiques, imperfections réalistes, negative prompt intégré.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
