
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Calendar, BarChart3, Tv, Newspaper, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PleWebappPage() {
  const features = [
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: 'Digital Fixtures & Results',
      description: 'Access the full league schedule, view upcoming matches, and get real-time results and stats as they happen.'
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: 'Live League Table',
      description: 'Follow your team\'s progress throughout the season with an automatically updated league log.'
    },
    {
      icon: <Tv className="h-8 w-8 text-primary" />,
      title: 'PLE TV: Highlights & More',
      description: 'Never miss a moment. Watch post-match highlights, exclusive interviews, and special features on demand.'
    },
    {
      icon: <Newspaper className="h-8 w-8 text-primary" />,
      title: 'Latest News & Articles',
      description: 'Stay informed with the latest news, match previews, and in-depth articles from across the league.'
    },
     {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Team & Player Profiles',
      description: 'Dive deep into stats, performance data, and profiles for every team and player in the league.'
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: 'Fan Engagement',
        description: 'Participate in polls, quizzes, and discussions. Connect with a community of passionate fans.'
    }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              The Digital Home of Eswatini Football
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              Experience the Premier League of Eswatini like never before. Live scores, fixtures, highlights, and news—all in one place.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Everything a Fan Needs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our web app is designed to bring you closer to the action, whether you're at home or on the go.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="shadow-lg hover:shadow-xl transition-shadow text-center p-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-headline font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

         {/* Visual Section */}
         <section className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Live the Game</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Our user-friendly interface is designed for the ultimate fan experience. Follow every match, track every goal, and feel the passion of Eswatini football right at your fingertips.
                    </p>
                     <ul className="mt-6 space-y-4 text-muted-foreground">
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                            <span><b className="text-foreground">Real-Time Updates:</b> Get instant notifications for kick-offs, goals, and final scores.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0"/>
                             <span><b className="text-foreground">Interactive Experience:</b> Clean design and intuitive navigation make it easy to find what you're looking for.</span>
                        </li>
                    </ul>
                </div>
                 <div>
                     <div className="relative w-full aspect-[4/3] max-w-lg mx-auto">
                        <Image src="https://picsum.photos/800/600" alt="PLE Web App on a screen" data-ai-hint="web application" fill className="object-cover rounded-lg shadow-2xl" />
                     </div>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to Dive In?</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Explore fixtures, check the latest results, and catch up on all the action from the Premier League of Eswatini.</p>
                 <div className="mt-8">
                     <Button asChild size="lg">
                         <Link href="#">Explore the App (Coming Soon)</Link>
                     </Button>
                 </div>
            </div>
        </section>
      </main>
    </div>
  );
}
