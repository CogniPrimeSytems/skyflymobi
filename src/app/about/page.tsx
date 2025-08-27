
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Target, Users, Globe } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  const values = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Innovation',
      description: 'We are driven by a passion for technology and its power to create positive change, constantly pushing the boundaries of what\'s possible.'
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: 'Impact',
      description: 'Our goal is to create tangible, sustainable value for our partners and the communities we serve, fostering economic growth and opportunity.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Collaboration',
      description: 'We believe in the power of partnership, working closely with stakeholders to build integrated solutions that benefit everyone.'
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Integrity',
      description: 'We operate with transparency and accountability, ensuring our platforms are secure, reliable, and worthy of our users\' trust.'
    }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              About Skyfly.mobi
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              We are a technology company dedicated to building the digital future of Eswatini through innovative, scalable, and integrated solutions.
            </p>
          </div>
        </section>

        {/* Mission and Vision Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Mission</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  To create a comprehensive digital ecosystem that optimizes, digitizes, and monetizes key sectors of Eswatini's economy, starting with football, to foster growth, engagement, and opportunity for all.
                </p>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Vision</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  To be the leading catalyst for digital transformation in Southern Africa, empowering organizations and individuals through world-class technology and data-driven insights.
                </p>
              </div>
            </div>
            <div>
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <Image src="https://picsum.photos/500/500" alt="Team collaborating on a project" data-ai-hint="team collaboration" fill className="object-cover rounded-lg shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Core Values</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide every decision we make and every line of code we write.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <Card key={value.title} className="text-center shadow-lg hover:shadow-xl transition-shadow p-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-headline font-semibold">{value.title}</h3>
                  <p className="mt-2 text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
