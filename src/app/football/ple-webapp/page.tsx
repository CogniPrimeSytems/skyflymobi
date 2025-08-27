
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Calendar, BarChart3, Tv, Newspaper, Users, PlayCircle, Trophy, Megaphone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { allTeams } from '@/lib/placeholder-data';


const FixturesResults = () => {
    const upcomingFixtures = [
        { id: 1, teamA: 'Mbabane Swallows', teamB: 'Mbabane Highlanders', date: '2024-08-24 15:00', venue: 'Somhlolo National Stadium', logoA: '/mbabane-swallows-logo.png', logoB: '/mbabane-highlanders-logo.png' },
        { id: 2, teamA: 'Manzini Wanderers', teamB: 'Green Mamba', date: '2024-08-25 15:00', venue: 'Mavuso Sports Centre', logoA: '/manzini-wanderers-logo.png', logoB: '/green-mamba-logo.png' },
    ];
    const recentResults = [
        { id: 1, teamA: 'Royal Leopard', teamB: 'Young Buffaloes', score: '2-1', logoA: '/royal-leopard-logo.png', logoB: '/young-buffaloes-logo.png' },
        { id: 2, teamA: 'Moneni Pirates', teamB: 'Nsingizini Hotspurs', score: '1-1', logoA: '/moneni-pirates-logo.png', logoB: '/nsingizini-hotspurs-logo.png' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
                <CardHeader><CardTitle>Upcoming Fixtures</CardTitle></CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {upcomingFixtures.map(fixture => (
                            <div key={fixture.id} className="p-3 bg-muted/50 rounded-lg">
                                <p className="text-sm text-muted-foreground">{fixture.date} - {fixture.venue}</p>
                                <div className="flex items-center justify-between mt-1">
                                    <div className="flex items-center gap-2">
                                        <Image src={fixture.logoA} alt={fixture.teamA} width={24} height={24} />
                                        <span className="font-medium">{fixture.teamA}</span>
                                    </div>
                                    <span className="font-bold text-lg">vs</span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{fixture.teamB}</span>
                                        <Image src={fixture.logoB} alt={fixture.teamB} width={24} height={24} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Recent Results</CardTitle></CardHeader>
                <CardContent>
                     <div className="space-y-4">
                        {recentResults.map(result => (
                            <div key={result.id} className="p-3 bg-muted/50 rounded-lg">
                                <div className="flex items-center justify-between mt-1">
                                    <div className="flex items-center gap-2">
                                        <Image src={result.logoA} alt={result.teamA} width={24} height={24} />
                                        <span className="font-medium">{result.teamA}</span>
                                    </div>
                                    <span className="font-bold text-2xl text-primary bg-background px-3 py-1 rounded-md">{result.score}</span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{result.teamB}</span>
                                        <Image src={result.logoB} alt={result.teamB} width={24} height={24} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const LeagueTable = () => (
    <Card>
        <CardHeader><CardTitle>Premier League Log</CardTitle></CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[10px]">#</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead className="text-center">MP</TableHead>
                        <TableHead className="text-center">W</TableHead>
                        <TableHead className="text-center">D</TableHead>
                        <TableHead className="text-center">L</TableHead>
                        <TableHead className="text-center">GD</TableHead>
                        <TableHead className="text-right">Pts</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {allTeams.sort((a,b) => parseInt(a.rank) - parseInt(b.rank)).map((team, index) => (
                         <TableRow key={team.id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Image src={team.logo || `https://placehold.co/24x24.png?text=${team.name.charAt(0)}`} alt={`${team.name} logo`} width={24} height={24} />
                                    <span className="font-medium">{team.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-center">22</TableCell>
                            <TableCell className="text-center">{team.performance.split('-')[0].replace('W:','').trim()}</TableCell>
                            <TableCell className="text-center">{team.performance.split('-')[2].replace('D:','').trim()}</TableCell>
                            <TableCell className="text-center">{team.performance.split('-')[1].replace('L:','').trim()}</TableCell>
                            <TableCell className="text-center">+15</TableCell>
                            <TableCell className="text-right font-bold">51</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

const PleTV = () => {
    const videos = [
        { id: 1, title: 'Swallows vs Highlanders: Derby Highlights', thumbnail: 'https://picsum.photos/400/225?random=1', dataHint: 'soccer match' },
        { id: 2, title: 'Wanderers Pre-Season Training', thumbnail: 'https://picsum.photos/400/225?random=2', dataHint: 'team training' },
        { id: 3, title: 'Interview with Sabelo Ndzinisa', thumbnail: 'https://picsum.photos/400/225?random=3', dataHint: 'player interview' },
        { id: 4, title: 'Goal of the Week: Edition 5', thumbnail: 'https://picsum.photos/400/225?random=4', dataHint: 'goal celebration' },
    ];
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map(video => (
                <Card key={video.id} className="overflow-hidden group">
                    <div className="relative aspect-video">
                        <Image src={video.thumbnail} alt={video.title} data-ai-hint={video.dataHint} fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="h-16 w-16 text-white"/>
                        </div>
                    </div>
                    <CardContent className="p-4">
                        <h3 className="font-semibold">{video.title}</h3>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

const LatestNews = () => {
     const articles = [
        { id: 1, title: 'PLE Season Kick-off Date Announced', excerpt: 'The Premier League of Eswatini has officially announced the start date for the 2024/25 season...', image: 'https://picsum.photos/400/250?random=10', dataHint: 'stadium calendar' },
        { id: 2, title: 'New Sponsorship Deal Unveiled', excerpt: 'A major new partner has joined the PLE, promising significant investment into grassroots development...', image: 'https://picsum.photos/400/250?random=11', dataHint: 'sponsorship handshake' },
        { id: 3, title: 'Player Transfer Window Update', excerpt: 'Who is moving where? Get the latest on all the major player transfers ahead of the new season...', image: 'https://picsum.photos/400/250?random=12', dataHint: 'player signing' },
     ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map(article => (
                <Card key={article.id}>
                    <Image src={article.image} alt={article.title} data-ai-hint={article.dataHint} width={400} height={250} className="rounded-t-lg object-cover" />
                    <CardHeader>
                        <CardTitle className="text-xl">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{article.excerpt}</p>
                        <Button variant="link" className="p-0 mt-2">Read More</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

const Teams = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {allTeams.map(team => (
            <Card key={team.id} className="flex flex-col items-center justify-center p-4 hover:bg-muted transition-colors">
                <Image src={team.logo || `https://placehold.co/96x96.png?text=${team.name.charAt(0)}`} alt={`${team.name} logo`} width={64} height={64} className="mb-2" />
                <p className="font-semibold text-center text-sm">{team.name}</p>
            </Card>
        ))}
    </div>
);

const FanEngagement = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
            <CardHeader><CardTitle>Goal of the Month Poll</CardTitle></CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Who scored the best goal in August? Cast your vote!</p>
                {/* Poll options can be dynamically rendered here */}
                <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">A. Musa Dlamini (Highlanders)</Button>
                    <Button variant="outline" className="w-full justify-start">B. Felix Badenhorst (Swallows)</Button>
                    <Button variant="outline" className="w-full justify-start">C. Fanelo Mamba (Buffaloes)</Button>
                </div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader><CardTitle>Match Predictor</CardTitle></CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Think you know who will win this weekend? Make your predictions!</p>
                <Button className="w-full">Predict Now</Button>
            </CardContent>
        </Card>
    </div>
);


export default function PleWebappPage() {
  const tabs = [
    { value: 'fixtures', icon: <Calendar className="h-5 w-5 mr-2" />, label: 'Fixtures & Results', component: <FixturesResults /> },
    { value: 'table', icon: <BarChart3 className="h-5 w-5 mr-2" />, label: 'League Table', component: <LeagueTable /> },
    { value: 'tv', icon: <Tv className="h-5 w-5 mr-2" />, label: 'PLE TV', component: <PleTV /> },
    { value: 'news', icon: <Newspaper className="h-5 w-5 mr-2" />, label: 'Latest News', component: <LatestNews /> },
    { value: 'teams', icon: <Users className="h-5 w-5 mr-2" />, label: 'Teams & Players', component: <Teams /> },
    { value: 'fans', icon: <Megaphone className="h-5 w-5 mr-2" />, label: 'Fan Engagement', component: <FanEngagement /> }
  ];

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-20 md:py-24 text-center">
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
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="fixtures" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto">
                    {tabs.map((tab) => (
                        <TabsTrigger key={tab.value} value={tab.value} className="flex-col sm:flex-row h-auto py-2 sm:py-1.5">
                            {tab.icon} {tab.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
              </div>

               {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                    {tab.component}
                </TabsContent>
               ))}
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
}

    