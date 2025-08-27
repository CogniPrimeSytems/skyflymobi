
'use client';

import { Banknote, ShieldCheck } from 'lucide-react';

export default function FinancePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
            <Banknote className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Finance & Insurance
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Secure, integrated financial services are at the core of the Skyfly.mobi ecosystem. This section will detail our offerings, including team-specific insurance products, micro-financing for merchants, and other innovative financial solutions.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
