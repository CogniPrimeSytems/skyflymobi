
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { matches } from "@/lib/placeholder-data";
import { Calendar, Shield, MapPin } from "lucide-react";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { InteractiveBackground } from "@/components/interactive-background";
import { useEffect, useState } from "react";

const MatchItem = ({ match }: { match: (typeof matches)[0] }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [matchDate, setMatchDate] = useState('');

  useEffect(() => {
    setIsMounted(true);
    setMatchDate(new Date(match.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }));
  }, [match.date]);

  return (
    <Card className="mb-4 shadow-md hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm">
      <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto sm:flex-1 justify-center sm:justify-start">
          <div className="flex items-center gap-2 min-w-[100px] sm:min-w-[120px] justify-end flex-1 sm:flex-none">
              <span className="font-bold text-right hidden sm:inline">{match.homeTeam}</span>
              <span className="font-bold sm:hidden text-right">{match.homeTeam.substring(0,3).toUpperCase()}</span>
              {match.homeTeam === 'Mbabane Highlanders' ? <Icons.logo className="h-8 w-8" /> : <Shield className="h-8 w-8 text-muted-foreground" />}
          </div>
          <div className="text-center">
              {match.status === 'Upcoming' ? (
                  <div className="text-sm font-semibold text-muted-foreground">VS</div>
              ) : (
                  <div className="text-2xl font-bold">{match.score}</div>
              )}
          </div>
           <div className="flex items-center gap-2 min-w-[100px] sm:min-w-[120px] flex-1 sm:flex-none">
              {match.awayTeam === 'Mbabane Highlanders' ? <Icons.logo className="h-8 w-8" /> : <Shield className="h-8 w-8 text-muted-foreground" />}
              <span className="font-bold hidden sm:inline">{match.awayTeam}</span>
              <span className="font-bold sm:hidden">{match.awayTeam.substring(0,3).toUpperCase()}</span>
          </div>
        </div>
        <div className="w-full sm:w-auto text-center sm:text-left my-2 sm:my-0 sm:mx-4">
          <p className="text-sm font-semibold flex items-center gap-2 justify-center sm:justify-start"><Calendar className="h-4 w-4" /> {isMounted ? matchDate : '...'}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-2 justify-center sm:justify-start"><MapPin className="h-3 w-3"/>{match.venue}</p>
        </div>
        <div className="w-full sm:w-auto flex justify-center mt-2 sm:mt-0">
          {match.status === 'Upcoming' ? (
               <Button asChild size="sm">
                  <Link href="/tickets">Buy Tickets</Link>
              </Button>
          ) : (
              <Button asChild variant="outline" size="sm">
                  <Link href={`/matches/${match.id}`}>View Highlights</Link>
              </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default function MatchesPage() {
  const upcomingMatches = matches.filter(m => m.status === 'Upcoming').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const results = matches.filter(m => m.status !== 'Upcoming').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  return (
    <InteractiveBackground className="interactive-spotlight-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">Match Center</h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Fixtures, results, and live updates. Everything you need to follow the Highlanders.
            </p>
        </div>

        <Tabs defaultValue="fixtures" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-card/50 backdrop-blur-sm">
            <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="live" disabled>Live</TabsTrigger>
            </TabsList>
            <TabsContent value="fixtures" className="mt-6">
            <Card className="bg-transparent border-0 shadow-none">
                <CardHeader>
                <CardTitle className="font-headline">Upcoming Matches</CardTitle>
                </CardHeader>
                <CardContent>
                {upcomingMatches.length > 0 ? (
                    upcomingMatches.map(match => <MatchItem key={match.id} match={match} />)
                ) : (
                    <p className="text-muted-foreground text-center py-8">No upcoming fixtures scheduled.</p>
                )}
                </CardContent>
            </Card>
            </TabsContent>
            <TabsContent value="results" className="mt-6">
            <Card className="bg-transparent border-0 shadow-none">
                <CardHeader>
                <CardTitle className="font-headline">Recent Results</CardTitle>
                </CardHeader>
                <CardContent>
                {results.length > 0 ? (
                    results.map(match => <MatchItem key={match.id} match={match} />)
                ) : (
                    <p className="text-muted-foreground text-center py-8">No results available.</p>
                )}
                </CardContent>
            </Card>
            </TabsContent>
            <TabsContent value="live" className="mt-6">
                <Card className="bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">Live Match <Badge variant="destructive" className="animate-pulse">LIVE</Badge></CardTitle>
                    </CardHeader>
                    <CardContent className="text-center py-16">
                        <p className="text-muted-foreground">There are no live matches currently.</p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
        </div>
    </InteractiveBackground>
  );
}
