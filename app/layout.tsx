import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Runda - Save Money Effortlessly',
  description: 'Automatic round-ups on every purchase. Build savings without changing your lifestyle.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
