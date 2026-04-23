import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { ReactQueryProvider } from '@/app/(app)/(providers)';
import { Header } from '@/widgets/header';

// import './globals.scss';
import './tailwind.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'RGB Test Task | Posts Hub',
  description:
    'A beautifully crafted Posts Application built with Next.js 15+ and FSD Architecture.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={'uk'}
      suppressHydrationWarning
    >
      <body className={`${inter.variable} font-sans antialiased bg-background`}>
        <ReactQueryProvider>
          <Header />
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}
