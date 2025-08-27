
'use client';

import { Store } from 'lucide-react';

export default function MerchantsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
         <div className="flex justify-center mb-4">
            <Store className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Merchants Portal
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The Merchants Portal is the central hub for our e-commerce partners. This section will provide a login and information for merchants to manage their storefronts, track inventory and sales, and access powerful analytics.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
