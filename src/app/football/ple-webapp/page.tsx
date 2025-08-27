
'use client';

import { Tv } from 'lucide-react';

export default function PleWebappPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
         <div className="flex justify-center mb-4">
            <Tv className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          PLE Web App
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The public-facing application for the Premier League of Eswatini. Here, fans can find digital fixtures, real-time results, league logs, and access PLE TV for live streams and highlights.
        </p>
         <p className="mt-4 text-sm text-muted-foreground">
          Content for this section is currently under development. Please check back soon.
        </p>
      </div>
    </div>
  );
}
