import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://jointidy.co'),
  title: { default: 'Tidy', template: '%s | Tidy' },
  description: 'Premium subscription home services in Miami. Cleaning. Lawn. Detail. Same Pro every visit.',
  openGraph: {
    type: 'website',
    siteName: 'Tidy',
    locale: 'en_US'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
