
'use client';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, BarChart, Dribbble, DollarSign, ShoppingCart, Shield, Zap, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { InteractiveBackground } from '@/components/interactive-background';

export default function Home() {
  const features = [
    {
      value: 'football',
      icon: <Shield className="h-5 w-5 mr-2" />,
      title: 'Eswatini Football Hub',
      description: 'Digitizing everything from player registrations to fan engagement and ticketing.',
      content: 'Our comprehensive football hub is designed to bring Eswatini football into the digital age. By leveraging cutting-edge technology, we provide tools for the EFA and PLE to manage registrations, fixtures, and league data seamlessly. For fans, this means unprecedented access to live scores, team updates, and digital ticketing through a secure, NFC-enabled in-app wallet, creating a more connected and engaged football community powered by real-time data.',
      image: 'https://picsum.photos/600/400',
      imageHint: 'stadium soccer',
    },
    {
      value: 'ecommerce',
      icon: <ShoppingCart className="h-5 w-5 mr-2" />,
      title: 'e-commerce Marketplace',
      description: 'A central place for teams to sell merchandise and for merchants to reach fans.',
      content: 'The Skyfly.mobi marketplace empowers teams to monetize their brand by selling official merchandise directly to their supporters. We provide a full-featured, AI-driven e-commerce platform, from storefront setup to secure payment processing with integrated cryptocurrency options. This allows teams to generate new revenue streams and gives fans a modern, personalized shopping experience.',
      image: 'https://picsum.photos/600/401',
      imageHint: 'retail store',
    },
    {
      value: 'finance',
      icon: <DollarSign className="h-5 w-5 mr-2" />,
      title: 'Finance & In-App Wallet',
      description: 'Secure payments, e-ticketing, and financial services powered by InstaPay.',
      content: "Integrated financial tools are at the core of our ecosystem. The in-app wallet, built on secure blockchain technology, allows for instant, cashless transactions—from buying tickets to purchasing merchandise. Powered by InstaPay, we ensure every transaction is secure, fast, and reliable, providing financial convenience for fans and robust, transparent revenue tracking for organizations.",
      image: 'https://picsum.photos/600/402',
      imageHint: 'digital wallet',
    },
    {
      value: 'betting',
      icon: <Dribbble className="h-5 w-5 mr-2" />,
      title: 'Sports Betting',
      description: 'Engage with local sports through our integrated and responsible betting platform.',
      content: 'Our integrated sports betting platform, Skybet, offers fans a new way to engage with local matches. Using machine learning algorithms for real-time odds and insights, we are committed to responsible gaming while providing an exciting, regulated, and secure environment for sports enthusiasts to support their favorite teams and add another layer of excitement to the game.',
      image: 'https://picsum.photos/600/403',
      imageHint: 'sports betting',
    },
    {
      value: 'analytics',
      icon: <BarChart className="h-5 w-5 mr-2" />,
      title: 'Data & Analytics',
      description: 'Powerful insights for EFA/PLE to drive growth, manage sponsorships, and understand fans.',
      content: "Data is the key to growth in the modern era. Our platform provides the EFA and PLE with powerful, AI-driven analytics dashboards to understand fan demographics, track viewership, analyze spending patterns, and measure engagement. These insights, derived from big data, enable data-driven decisions that can drive sponsorship value, optimize team performance, and foster a deeper connection with the fanbase.",
      image: 'https://picsum.photos/600/404',
      imageHint: 'data dashboard',
    },
    {
      value: 'more',
      icon: <ArrowRight className="h-5 w-5 mr-2" />,
      title: 'And Much More...',
      description: 'Including transport, advertising, membership portals, and a white-label product suite.',
      content: "Skyfly.mobi is an ever-expanding ecosystem. We are pioneering IoT solutions for smart stadiums, developing drone-based broadcasting, and building a decentralized application (dApp) for transparent governance. Beyond the core features, we are developing solutions for transport logistics, targeted advertising, comprehensive membership management portals, and a white-label suite that allows partners to leverage our technology under their own brand. The future is integrated, and it's built on Skyfly.",
      image: 'https://picsum.photos/600/405',
      imageHint: 'city network',
    },
  ];

  const stats = [
    { icon: <Wallet className="h-8 w-8 text-primary" />, value: "50K+", label: "Digital Wallets" },
    { icon: <Users className="h-8 w-8 text-primary" />, value: "10K+", label: "Team Memberships" },
    { icon: <Zap className="h-8 w-8 text-primary" />, value: "E1M+", label: "Transaction Volume" },
  ]

  const partners = [
      { name: "EFA", logo: "/efa-logo.png", hint: "EFA logo" },
      { name: "PLE", logo: "/ple-logo.png", hint: "PLE logo" },
      { name: "InstaPay", logo: "/instapay-logo.png", hint: "Instapay logo" },
      { name: "Skybet", logo: "/skybet-logo.png", hint: "Skybet logo" },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-background">
           <InteractiveBackground className="interactive-spotlight-bg flex h-[70vh] min-h-[500px] w-full flex-col items-center justify-center">
            <div className="relative z-10 text-center p-4">
                <div className="flex flex-col items-center justify-center mb-4">
                <Icons.logo width={240} height={90} />
                </div>
                <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                Eswatini's Premium Super E-commerce Hub for Football
                Optimization, Digitization, and Monetization.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                    <Link href="/contact">Learn More</Link>
                </Button>
                </div>
            </div>
           </InteractiveBackground>
        </section>

        {/* Stats Section */}
        <section className="border-y bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                    {stats.map(stat => (
                         <div key={stat.label} className="flex flex-col items-center gap-2">
                             {stat.icon}
                             <div className="text-4xl font-bold font-headline">{stat.value}</div>
                             <p className="text-muted-foreground">{stat.label}</p>
                         </div>
                    ))}
                </div>
            </div>
        </section>


        <section className="py-16 md:py-24 bg-background">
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
                  <Card className="shadow-lg bg-card overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                      <div className="md:col-span-2">
                        <div className="relative w-full h-64 md:h-full min-h-[300px]">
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

         {/* How It Works Section */}
        <section className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">From Vision to Value</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">A simple, powerful process to transform organizations.</p>
                </div>
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Dashed line connector for desktop */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -translate-y-1/2">
                        <svg width="100%" height="2">
                            <line x1="0" y1="1" x2="100%" y2="1" strokeWidth="2" strokeDasharray="8 8" className="stroke-border" />
                        </svg>
                    </div>

                    <div className="flex flex-col items-center text-center relative z-10">
                        <div className="bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background">1</div>
                        <h3 className="text-xl font-semibold mb-2">Digitize</h3>
                        <p className="text-muted-foreground">We build the digital infrastructure, from membership portals to e-commerce stores, bringing your operations online.</p>
                    </div>
                    <div className="flex flex-col items-center text-center relative z-10">
                        <div className="bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background">2</div>
                        <h3 className="text-xl font-semibold mb-2">Analyze</h3>
                        <p className="text-muted-foreground">Our platform collects data and provides powerful analytics, turning raw information into actionable insights for growth.</p>
                    </div>
                    <div className="flex flex-col items-center text-center relative z-10">
                        <div className="bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background">3</div>
                        <h3 className="text-xl font-semibold mb-2">Monetize</h3>
                        <p className="text-muted-foreground">We unlock new revenue streams through sponsorships, advertising, e-ticketing, and merchandise sales.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Partners Section */}
        <section className="py-12 md:py-20">
             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8">Powering the future with our trusted partners</h3>
                <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
                   {partners.map(partner => (
                       <div key={partner.name} className="relative h-12 w-32 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                         <Image src={partner.logo} alt={partner.name} data-ai-hint={partner.hint} fill className="object-contain" />
                       </div>
                   ))}
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Transform Your Organization?</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Join the digital revolution and unlock new opportunities with Skyfly.mobi.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="/contact">Get In Touch</Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
