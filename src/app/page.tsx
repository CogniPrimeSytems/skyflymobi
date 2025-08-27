'use client';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BarChart, Dribbble, DollarSign, ShoppingCart, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Home() {

  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Eswatini Football Hub",
      description: "Digitizing everything from player registrations to fan engagement and ticketing."
    },
    {
      icon: <ShoppingCart className="h-8 w-8 text-primary" />,
      title: "E-commerce Marketplace",
      description: "A central place for teams to sell merchandise and for merchants to reach fans."
    },
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Finance & In-App Wallet",
      description: "Secure payments, e-ticketing, and financial services powered by InstaPay."
    },
    {
      icon: <Dribbble className="h-8 w-8 text-primary" />,
      title: "Sports Betting",
      description: "Engage with local sports through our integrated and responsible betting platform."
    },
     {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: "Data & Analytics",
      description: "Powerful insights for EFA/PLE to drive growth, manage sponsorships, and understand fans."
    },
     {
      icon: <ArrowRight className="h-8 w-8 text-primary" />,
      title: "And Much More...",
      description: "Including transport, advertising, membership portals, and a white-label product suite."
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-primary-foreground bg-gray-900">
          <Image
            src="https://picsum.photos/1200/800"
            alt="Abstract digital background"
            data-ai-hint="digital abstract"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            className="absolute inset-0 z-0 opacity-20"
          />
          <div className="relative z-10 text-center p-4">
             <div className="flex flex-col items-center justify-center mb-4">
                <Icons.logo width={160} height={160} />
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-white mt-4">
                  Skyfly.mobi
                </h1>
            </div>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/80">
              Eswatini's Premium Super E-commerce Hub for Football Optimization, Digitization, and Monetization.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                    <Link href="/dashboard">
                        Access Portal <ArrowRight className="ml-2" />
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="/contact">
                        Learn More
                    </Link>
                </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">The Future of Eswatini's Digital Economy</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Skyfly.mobi is a comprehensive ecosystem designed to innovate and monetize key sectors, starting with Eswatini Football.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map(feature => (
                        <Card key={feature.title} className="text-center shadow-lg hover:shadow-primary/20 transition-all duration-300">
                            <CardHeader>
                                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                                    {feature.icon}
                                </div>
                                <CardTitle className="font-headline">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
