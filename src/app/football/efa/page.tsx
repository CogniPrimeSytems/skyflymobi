
'use client';

import { Shield } from 'lucide-react';

export default function EfaPortalPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
         <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Eswatini Football Association (EFA) Portal
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          This is the administrative hub for the EFA. This section will provide access to tools for managing player registrations, national development programs, and overseeing the entire football ecosystem in Eswatini.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
