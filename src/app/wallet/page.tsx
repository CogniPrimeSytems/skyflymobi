
'use client';

import { Wallet as WalletIcon } from 'lucide-react';

export default function WalletPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
         <div className="flex justify-center mb-4">
            <WalletIcon className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          In-App Wallet
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The Skyfly.mobi in-app wallet is a secure, NFC-enabled digital wallet that powers our entire ecosystem. This section will provide details on its features, including e-ticketing, peer-to-peer transfers, merchant payments, and our loyalty and rewards program.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
