
'use client';

import { Megaphone } from 'lucide-react';

export default function MarketingPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
            <Megaphone className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Marketing & Advertising
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Leverage the Skyfly.mobi platform to reach a highly engaged audience. This section will detail our marketing and advertising solutions, including in-app promotions, sponsored content, and data-driven campaigns.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
