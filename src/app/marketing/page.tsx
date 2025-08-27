
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Megaphone, Target, BarChart, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function MarketingPage() {
  const adSolutions = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: 'Targeted Campaigns',
      description: 'Reach specific fan demographics based on their favorite teams, location, and in-app behavior with our powerful, data-driven advertising tools.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Sponsored Content',
      description: 'Integrate your brand natively within our ecosystem through sponsored articles, video highlights, and social media promotions.'
    },
    {
      icon: <Megaphone className="h-8 w-8 text-primary" />,
      title: 'Match-Day Promotions',
      description: 'Capture fans\' attention when they are most engaged with in-app banners, pre-match notifications, and stadium screen advertising opportunities.'
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Performance Analytics',
      description: 'Measure your campaign\'s success with a dedicated analytics dashboard, providing clear insights into reach, engagement, and ROI.'
    }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              Connect with Eswatini's Most Passionate Audience
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              Leverage the Skyfly.mobi platform to place your brand at the heart of Eswatini football and reach thousands of dedicated fans.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Start Your Campaign</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Our Advertising Solutions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful and flexible tools to help you achieve your marketing goals.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {adSolutions.map((solution) => (
                <Card key={solution.title} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="flex flex-row items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md">
                        {solution.icon}
                    </div>
                    <div>
                        <CardTitle className="font-headline text-xl">{solution.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{solution.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Advertise With Us */}
         <section className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                     <div className="relative w-full aspect-video max-w-lg mx-auto">
                        <Image src="https://picsum.photos/600/338?random=20" alt="Fans celebrating in a stadium" data-ai-hint="fans celebrating" fill className="object-cover rounded-lg shadow-2xl" />
                     </div>
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Reach an Engaged & Captive Audience</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                       Football isn't just a game in Eswatini; it's a passion that unites communities. By advertising on Skyfly.mobi, you're not just buying ad space—you're connecting with a loyal and emotionally invested audience at the moments that matter most.
                    </p>
                    <ul className="mt-6 space-y-4 text-muted-foreground">
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Unmatched Engagement:</b> Connect with users who actively spend time on the platform checking scores, buying tickets, and engaging with content.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                             <span><b className="text-foreground">Brand Association:</b> Align your brand with the excitement and passion of local football, building positive sentiment and loyalty.</span>
                        </li>
                         <li className="flex items-start gap-3">
                           <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Measurable Impact:</b> Track your campaign performance in real-time and see the direct impact on your business goals.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Grow Your Brand?</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Let's work together to create a campaign that resonates with Eswatini's football fans.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="/contact">Speak to Our Team</Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
