
'use client';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, BarChart, Dribbble, DollarSign, ShoppingCart, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      value: 'football',
      icon: <Shield className="h-5 w-5 mr-2" />,
      title: 'Eswatini Football Hub',
      description: 'Digitizing everything from player registrations to fan engagement and ticketing.',
      content: 'Our comprehensive football hub is designed to bring Eswatini football into the digital age. We provide tools for the EFA and PLE to manage registrations, fixtures, and league data seamlessly. For fans, it means unprecedented access to live scores, team updates, and digital ticketing, creating a more connected and engaged football community.',
      image: 'https://picsum.photos/600/400',
      imageHint: 'stadium soccer',
    },
    {
      value: 'ecommerce',
      icon: <ShoppingCart className="h-5 w-5 mr-2" />,
      title: 'E-commerce Marketplace',
      description: 'A central place for teams to sell merchandise and for merchants to reach fans.',
      content: 'The Skyfly.mobi marketplace empowers teams to monetize their brand by selling official merchandise directly to their supporters. We provide a full-featured e-commerce platform, from storefront setup to secure payment processing, allowing teams to generate new revenue streams and fans to proudly wear their colors.',
      image: 'https://picsum.photos/600/401',
      imageHint: 'retail store',
    },
    {
      value: 'finance',
      icon: <DollarSign className="h-5 w-5 mr-2" />,
      title: 'Finance & In-App Wallet',
      description: 'Secure payments, e-ticketing, and financial services powered by InstaPay.',
      content: "Integrated financial tools are at the core of our ecosystem. The in-app wallet allows for cashless transactions, from buying tickets to purchasing merchandise. Powered by InstaPay, we ensure every transaction is secure, fast, and reliable, providing financial convenience for fans and robust revenue tracking for organizations.",
      image: 'https://picsum.photos/600/402',
      imageHint: 'digital wallet',
    },
    {
      value: 'betting',
      icon: <Dribbble className="h-5 w-5 mr-2" />,
      title: 'Sports Betting',
      description: 'Engage with local sports through our integrated and responsible betting platform.',
      content: 'Our integrated sports betting platform, Skybet, offers fans a new way to engage with local matches. We are committed to responsible gaming while providing an exciting, regulated, and secure environment for sports enthusiasts to support their favorite teams and add another layer of excitement to the game.',
      image: 'https://picsum.photos/600/403',
      imageHint: 'sports betting',
    },
    {
      value: 'analytics',
      icon: <BarChart className="h-5 w-5 mr-2" />,
      title: 'Data & Analytics',
      description: 'Powerful insights for EFA/PLE to drive growth, manage sponsorships, and understand fans.',
      content: "Data is the key to growth. Our platform provides the EFA and PLE with powerful analytics dashboards to understand fan demographics, track viewership, analyze spending patterns, and measure engagement. These insights enable data-driven decisions that can drive sponsorship value and foster a deeper connection with the fanbase.",
      image: 'https://picsum.photos/600/404',
      imageHint: 'data dashboard',
    },
    {
      value: 'more',
      icon: <ArrowRight className="h-5 w-5 mr-2" />,
      title: 'And Much More...',
      description: 'Including transport, advertising, membership portals, and a white-label product suite.',
      content: "Skyfly.mobi is an ever-expanding ecosystem. Beyond the core features, we are developing solutions for transport logistics, targeted advertising, comprehensive membership management portals, and a white-label suite that allows partners to leverage our technology under their own brand. The future is integrated, and it's built on Skyfly.",
      image: 'https://picsum.photos/600/405',
      imageHint: 'city network',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-primary-foreground bg-gray-900">
          <Image
            src="https://picsum.photos/1200/800"
            alt="Abstract digital background"
            data-ai-hint="digital abstract"
            fill
            className="absolute inset-0 z-0 opacity-20 object-cover"
          />
          <div className="relative z-10 text-center p-4">
            <div className="flex flex-col items-center justify-center mb-4">
              <Icons.logo width={240} height={90} />
            </div>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/80">
              Eswatini's Premium Super E-commerce Hub for Football
              Optimization, Digitization, and Monetization.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Access Portal <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white hover:text-primary"
              >
                <Link href="/contact">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                The Future of Eswatini's Digital Economy
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Skyfly.mobi is a comprehensive ecosystem designed to innovate
                and monetize key sectors, starting with Eswatini Football.
              </p>
            </div>

            <Tabs defaultValue="football" className="w-full">
              <div className="flex justify-center">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto">
                  {features.map((feature) => (
                    <TabsTrigger
                      key={feature.value}
                      value={feature.value}
                      className="flex-col sm:flex-row h-auto py-2 sm:py-1.5"
                    >
                      {feature.icon}
                      <span className="mt-1 sm:mt-0">{feature.title}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {features.map((feature) => (
                <TabsContent
                  key={feature.value}
                  value={feature.value}
                  className="mt-8"
                >
                  <Card className="shadow-lg bg-card">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                      <div className="md:col-span-2">
                        <div className="relative w-full h-64 md:h-full min-h-[250px] rounded-t-lg md:rounded-l-lg md:rounded-r-none overflow-hidden">
                           <Image
                            src={feature.image}
                            alt={feature.title}
                            data-ai-hint={feature.imageHint}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className="md:col-span-3">
                         <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                {feature.icon}
                                {feature.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                             <p className="text-muted-foreground text-base">
                                {feature.content}
                            </p>
                            <Button asChild className="mt-6">
                                <Link href="/contact">
                                    Learn More <ArrowRight className="ml-2"/>
                                </Link>
                            </Button>
                          </CardContent>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
}
