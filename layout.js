import { Syne, Inter } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Sathwik Thelidevarapalli — AI · Backend · ML',
  description:
    'B.Tech IT student specializing in Artificial Intelligence, Backend Development, and Machine Learning. FastAPI · Python · RAG · Semantic Search.',
  keywords: ['AI', 'Backend', 'Machine Learning', 'FastAPI', 'Python', 'RAG'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
