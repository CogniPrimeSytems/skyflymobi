
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Shield, BarChart, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PlePortalPage() {
    const keyRoles = [
        {
            icon: <Trophy className="h-8 w-8 text-primary" />,
            title: 'Elite Competition',
            description: 'Organizing and managing Eswatini\'s top-tier professional football league, ensuring competitive balance and high standards of play.'
        },
        {
            icon: <BarChart className="h-8 w-8 text-primary" />,
            title: 'Commercial Growth',
            description: 'Securing sponsorships, managing broadcasting rights, and driving revenue to ensure the league\'s financial sustainability and growth.'
        },
        {
            icon: <Users className="h-8 w-8 text-primary" />,
            title: 'Fan Engagement',
            description: 'Creating a vibrant match-day experience and digital content that connects fans with their favorite clubs and players.'
        },
        {
            icon: <Shield className="h-8 w-8 text-primary" />,
            title: 'Club Development',
            description: 'Supporting member clubs with resources and guidelines to promote professionalism and long-term stability.'
        }
    ];

  return (
    <div className="flex flex-col">
       <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-center mb-4">
                <Image src="/ple-logo.png" alt="PLE Logo" width={100} height={100} />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              Premier League of Eswatini
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              The pinnacle of professional football in the Kingdom, showcasing the nation's top talent and delivering thrilling competition to passionate fans.
            </p>
          </div>
        </section>

        {/* Core Functions Section */}
        <section id="functions" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Our Role in Eswatini Football
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We are committed to elevating the standard of professional football and creating a world-class sports entertainment product.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {keyRoles.map((feature) => (
                <Card key={feature.title} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="flex flex-row items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md">
                        {feature.icon}
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Experience the Action</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Visit the official PLE Web App for fixtures, results, and the latest news.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="/football/ple-webapp">Go to PLE Web App <ArrowRight className="ml-2"/></Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
