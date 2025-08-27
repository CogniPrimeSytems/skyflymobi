
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';
import { LocalizationProvider } from '@/hooks/use-localization';
import { ScrollToTop } from '@/components/scroll-to-top';
import { WhatsAppChat } from '@/components/whatsapp-chat';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Skyfly.mobi - Eswatini Super E-commerce Hub',
  description: 'The premium super e-commerce hub for Eswatini Football Optimization, Digitization, and Monetization.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased'
        )}
      >
        <AuthProvider>
          <LocalizationProvider>
            <Header />
            <main className="flex-1"><Suspense>{children}</Suspense></main>
            <Footer />
            <Toaster />
            <ScrollToTop />
            <WhatsAppChat />
          </LocalizationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
