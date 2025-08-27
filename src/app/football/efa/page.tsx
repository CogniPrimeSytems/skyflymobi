
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Flag, Users, BarChart, ArrowRight, BookUser } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function EfaPortalPage() {
    const coreFunctions = [
        {
            icon: <Shield className="h-8 w-8 text-primary" />,
            title: 'Governance & Administration',
            description: 'Overseeing all football activities in Eswatini, ensuring adherence to regulations, and managing player and official registrations.'
        },
        {
            icon: <Flag className="h-8 w-8 text-primary" />,
            title: 'National Teams',
            description: 'Managing all national squads, from the senior teams to youth levels, for international competitions.'
        },
        {
            icon: <BarChart className="h-8 w-8 text-primary" />,
            title: 'Football Development',
            description: 'Implementing grassroots programs, youth leagues, and coaching education to nurture future talent.'
        },
        {
            icon: <BookUser className="h-8 w-8 text-primary" />,
            title: 'Competitions',
            description: 'Organizing and sanctioning all national leagues and tournaments, including the Premier League.'
        }
    ];

    const nationalTeams = [
        { name: "Sihlangu Semnikati (Senior Men's)", logo: '/sihlangu-logo.png', description: "The nation's pride, competing in CAF and FIFA tournaments." },
        { name: "Senior Women's National Team", logo: '/efa-logo.png', description: "Representing Eswatini in women's football on the continental stage." },
        { name: "U-23 National Team", logo: '/efa-logo.png', description: "The Olympic squad, a crucial step for players moving to senior level." },
        { name: "U-20 & U-17 National Teams", logo: '/efa-logo.png', description: 'The foundation of our future, participating in youth championships.' },
    ];
    
    const developmentPrograms = [
        { title: 'Youth Leagues', description: 'Structured leagues for U13, U15, and U17 age groups across all four regions of Eswatini.' },
        { title: 'Schools Football', description: 'Partnerships with schools to integrate football into the curriculum and identify young talent.' },
        { title: 'Coaching Education', description: 'CAF-certified coaching courses to improve the quality of coaching from grassroots to elite levels.' },
        { title: 'Women\'s Football Development', description: 'Dedicated programs to increase participation and create competitive pathways for female players.' },
    ]

  return (
    <div className="flex flex-col">
       <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-32 text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-center mb-4">
                <Image src="/efa-logo.png" alt="EFA Logo" width={100} height={100} />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">
              Eswatini Football Association
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              The official governing body of football in the Kingdom of Eswatini. Our mission is to develop, promote, and regulate the beautiful game at all levels.
            </p>
             <div className="mt-8 flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/portal">Admin Portal</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Core Functions Section */}
        <section id="functions" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Our Core Mandate
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We are dedicated to building a strong and sustainable football ecosystem for the nation.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coreFunctions.map((feature) => (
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

        {/* National Teams Section */}
        <section className="py-16 md:py-24 bg-muted/50">
           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Our National Teams</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Flying the flag of Eswatini on the international stage.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {nationalTeams.map(team => (
                        <Card key={team.name}>
                            <CardHeader className="flex flex-row items-center gap-4">
                                <Image src={team.logo} alt={team.name} width={48} height={48} />
                                <div>
                                    <CardTitle>{team.name}</CardTitle>
                                    <CardDescription>{team.description}</CardDescription>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
           </div>
        </section>

        {/* Development Section */}
        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                 <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Building the Future</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Our development programs are the lifeblood of Eswatini football, creating opportunities for young talent to grow and succeed from the grassroots up.
                    </p>
                    <ul className="mt-6 space-y-4">
                       {developmentPrograms.map(program => (
                         <li key={program.title}>
                            <h4 className="font-semibold text-foreground">{program.title}</h4>
                            <p className="text-muted-foreground">{program.description}</p>
                        </li>
                       ))}
                    </ul>
                </div>
                <div>
                     <div className="relative w-full aspect-square max-w-lg mx-auto">
                        <Image src="https://picsum.photos/600/600" alt="Youth players in a training session" data-ai-hint="youth soccer" fill className="object-cover rounded-lg shadow-2xl" />
                     </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
