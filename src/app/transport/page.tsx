
'use client';

import { Bus } from 'lucide-react';

export default function TransportPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
            <Bus className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Transport & Logistics
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Integrated transport solutions are a key part of the Skyfly.mobi vision. This section will detail our services for fan transport to stadiums, merchandise logistics for our e-commerce platform, and other innovative transport-related services.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
