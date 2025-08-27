
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Store, TrendingUp, Bot, ShieldCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function MerchantsPage() {
  const features = [
    {
      icon: <Store className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Storefronts',
      description: 'Get a fully managed, AI-driven e-commerce storefront. Sell official merchandise, manage inventory, and launch your brand with zero upfront cost.'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Powerful Analytics',
      description: 'Access a dedicated dashboard with real-time analytics. Track sales, understand customer behavior, and make data-driven decisions to grow your business.'
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'Automated Marketing',
      description: 'Leverage our AI tools to create targeted marketing campaigns, reaching thousands of passionate football fans directly through the app.'
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Secure & Seamless',
      description: 'All transactions are processed through our secure payment gateway, powered by InstaPay. We handle the tech, so you can focus on your products.'
    }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              Become a Skyfly.mobi Merchant
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              Join Eswatini's largest digital marketplace and connect your business with thousands of engaged fans and customers.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/portal">Login to Merchant Portal</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Tools to Power Your Growth
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform provides everything you need to launch, manage, and scale your e-commerce business.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature) => (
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

        {/* How it works */}
         <section className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                     <div className="relative w-full aspect-video max-w-lg mx-auto">
                        <Image src="https://picsum.photos/600/338" alt="Merchant dashboard analytics" data-ai-hint="dashboard analytics" fill className="object-cover rounded-lg shadow-2xl" />
                     </div>
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Simple, Powerful, and Built for You</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Whether you're a football club or a local business, our portal is designed for ease of use. We handle the complexity of e-commerce so you can focus on what you do best: creating great products.
                    </p>
                    <ul className="mt-6 space-y-4 text-muted-foreground">
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Easy Onboarding:</b> Get your storefront online in minutes.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                             <span><b className="text-foreground">Inventory Management:</b> Easily track your stock levels across all products.</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Order Fulfillment:</b> Manage orders and shipping from one central location.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Start Selling?</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Register today to create your storefront and join the Skyfly.mobi marketplace.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="/signup">Register Your Business</Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
