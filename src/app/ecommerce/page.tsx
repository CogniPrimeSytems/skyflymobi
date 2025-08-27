
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Bot, Store, Users, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function EcommercePage() {
  const features = [
    {
      icon: <Store className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Storefronts for Teams',
      description: 'We provide football teams with fully managed, AI-driven e-commerce storefronts. Sell official merchandise, manage inventory, and understand your sales with powerful analytics, all with zero upfront cost.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'A Central Marketplace for Merchants',
      description: 'Local merchants can tap into a passionate and engaged football fanbase. Our platform provides the tools to list products, manage sales, and grow your business within a thriving digital ecosystem.'
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-primary" />,
      title: 'A Unified Shopping Experience for Fans',
      description: 'For fans, the marketplace is a one-stop-shop for all their favorite teams\' gear. Enjoy a seamless, secure shopping experience with personalized recommendations and exclusive member discounts.'
    },
    {
        icon: <Bot className="h-8 w-8 text-primary" />,
        title: 'Advanced Technology & Security',
        description: 'Our platform is built on a secure, scalable foundation, featuring integrated payment solutions like InstaPay, support for cryptocurrency, and AI-powered tools to prevent fraud and enhance user experience.'
    }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              The Future of Commerce in Eswatini
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              A centralized e-commerce marketplace connecting football teams, local merchants, and passionate fans like never before.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/merchants">Become a Merchant</Link>
              </Button>
               <Button asChild size="lg" variant="outline">
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                An Ecosystem for Growth
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Skyfly.mobi provides the tools and technology to empower teams and businesses while delivering value to fans.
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
                     <div className="relative w-full aspect-square max-w-lg mx-auto">
                        <Image src="https://picsum.photos/600/600" alt="Team merchandise in an online store" data-ai-hint="online store" fill className="object-cover rounded-lg shadow-2xl" />
                     </div>
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Monetize Your Brand, Empower Your Business</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Whether you're a football club looking to launch a merchandise line or a local business wanting to reach new customers, our platform is designed for you. We handle the technology so you can focus on what you do best.
                    </p>
                    <ul className="mt-6 space-y-4 text-muted-foreground">
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Easy Onboarding:</b> Get your products online in minutes with our simple-to-use merchant portal.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                             <span><b className="text-foreground">Powerful Analytics:</b> Track sales, understand customer behavior, and make data-driven decisions with your dedicated dashboard.</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Secure & Seamless:</b> All transactions are processed securely, offering peace of mind for you and your customers.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Start Selling?</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Join the leading digital marketplace in Eswatini and connect with thousands of fans and customers.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="/merchants">Register as a Merchant</Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
