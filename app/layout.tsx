import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yanna | Portfolio',
  description: 'Personal portfolio website showcasing projects and experience',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-matcha-50 text-matcha-900">
        {children}
      </body>
    </html>
  );
}
