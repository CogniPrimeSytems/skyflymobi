
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { matches as initialMatches, liveMatchEvents, liveChatMessages as initialLiveChatMessages } from "@/lib/placeholder-data";
import { Calendar, Shield, MapPin, Clock, Goal, MessageSquare } from "lucide-react";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { InteractiveBackground } from "@/components/interactive-background";
import { useEffect, useState, FormEvent } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";

const MatchItem = ({ match }: { match: (typeof initialMatches)[0] }) => {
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

const LiveMatchComponent = ({ match }: { match: (typeof initialMatches)[0] }) => {
    const [time, setTime] = useState(45); // Start at 45 mins for simulation
    const { user } = useAuth();
    const [chatMessages, setChatMessages] = useState(initialLiveChatMessages);
    const [newMessage, setNewMessage] = useState('');
    
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prevTime => (prevTime >= 90 ? 90 : prevTime + 1));
        }, 1000 * 60); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const handleSendMessage = (e: FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;
        
        const message = {
            id: chatMessages.length + 1,
            user: {
                name: user.displayName || 'Fan',
                avatar: user.photoURL || 'https://placehold.co/100x100.png'
            },
            message: newMessage,
        };

        setChatMessages([...chatMessages, message]);
        setNewMessage('');
    };

    const YellowCardIcon = () => <div className="w-3 h-4 bg-yellow-400 border border-yellow-600 rounded-sm" />;
    const RedCardIcon = () => <div className="w-3 h-4 bg-red-500 border border-red-700 rounded-sm" />;

    return (
        <Card className="bg-card/50 backdrop-blur-sm shadow-2xl border-primary/50">
             <CardHeader className="text-center">
                <div className="flex justify-around items-center">
                    <div className="flex flex-col items-center gap-2 text-foreground">
                      <Icons.logo className="h-16 w-16" />
                      <p className="font-bold mt-2 text-center text-lg">{match.homeTeam}</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center gap-2 justify-center text-sm font-semibold text-primary animate-pulse">
                            <Clock className="h-4 w-4" />
                            <span>{time}'</span>
                        </div>
                        <h2 className="text-5xl font-bold my-2">{match.score}</h2>
                         <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                    </div>
                     <div className="flex flex-col items-center gap-2 text-foreground">
                      <Shield className="h-16 w-16" />
                      <p className="font-bold mt-2 text-center text-lg">{match.awayTeam}</p>
                    </div>
                  </div>
             </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                        <h3 className="font-headline text-lg mb-4">Match Timeline</h3>
                        <ScrollArea className="h-72 pr-4">
                           <div className="relative pl-6">
                             {/* Vertical line */}
                             <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-border"></div>
                             
                             <div className="space-y-6">
                                {liveMatchEvents.map((event, index) => (
                                    <div key={index} className="relative flex items-center gap-4">
                                        <div className="absolute left-0 h-full flex items-center">
                                            <div className="h-5 w-5 rounded-full bg-card ring-4 ring-primary flex items-center justify-center">
                                                {event.type === 'goal' && <Goal className="h-3 w-3 text-primary-foreground" />}
                                                {event.type === 'yellow-card' && <YellowCardIcon />}
                                                {event.type === 'red-card' && <RedCardIcon />}
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0 w-16 text-right font-semibold">{event.time}'</div>
                                        <div>
                                            <p className="font-bold">{event.player}</p>
                                            <p className="text-sm text-muted-foreground">{event.description}</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                           </div>
                        </ScrollArea>
                    </div>
                     <div>
                        <h3 className="font-headline text-lg mb-4 flex items-center gap-2">
                            <MessageSquare className="h-5 w-5"/>
                            Live Fan Chat
                        </h3>
                         <Card className="h-72 flex flex-col">
                           <ScrollArea className="flex-1 p-4">
                            <div className="space-y-4">
                                {chatMessages.map(msg => (
                                    <div key={msg.id} className="flex gap-2 text-sm">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={msg.user.avatar} />
                                            <AvatarFallback>{msg.user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <span className="font-bold">{msg.user.name}:</span>
                                            <span className="text-muted-foreground ml-1">{msg.message}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                           </ScrollArea>
                           <div className="p-2 border-t">
                               <form onSubmit={handleSendMessage}>
                                    <Input 
                                        placeholder="Join the chat..." 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        disabled={!user}
                                    />
                               </form>
                           </div>
                         </Card>
                     </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default function MatchesPage() {
  const upcomingMatches = initialMatches.filter(m => m.status === 'Upcoming').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const results = initialMatches.filter(m => m.status !== 'Upcoming' && m.status !== 'Live').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const liveMatch = initialMatches.find(m => m.status === 'Live');
  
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
            <TabsTrigger value="live">
                Live
                {liveMatch && <span className="ml-2 h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>}
            </TabsTrigger>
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
               {liveMatch ? (
                    <LiveMatchComponent match={liveMatch} />
               ) : (
                <Card className="bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">Live Match</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center py-16">
                        <p className="text-muted-foreground">There are no live matches currently.</p>
                    </CardContent>
                </Card>
               )}
            </TabsContent>
        </Tabs>
        </div>
    </InteractiveBackground>
  );
}

    