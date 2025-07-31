import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { matches } from "@/lib/placeholder-data";
import { Calendar, MapPin, Ticket, Shield } from "lucide-react";
import { Icons } from "@/components/icons";
import Image from 'next/image';

export default function TicketsPage() {
    const upcomingMatches = matches.filter(m => m.status === 'Upcoming');

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Buy Tickets</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Don't miss a moment of the action. Secure your seat and support the Highlanders!
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-headline font-bold mb-4">Upcoming Home Games</h2>
                    <div className="space-y-6">
                        {upcomingMatches.length > 0 ? (
                            upcomingMatches.map(match => (
                                <Card key={match.id} className="shadow-lg hover:shadow-xl transition-shadow flex flex-col sm:flex-row">
                                    <div className="flex-1">
                                        <CardHeader>
                                            <CardTitle className="font-headline text-xl flex items-center gap-4">
                                                <span>{match.homeTeam}</span>
                                                <span className="text-muted-foreground">vs</span>
                                                <span>{match.awayTeam}</span>
                                            </CardTitle>
                                             <CardDescription className="flex items-center gap-4 pt-2">
                                                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(match.date).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {match.venue}</span>
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-muted-foreground">General Admission starting from R80.00</p>
                                        </CardContent>
                                    </div>
                                    <div className="p-6 flex items-center justify-center border-t lg:border-t-0 lg:border-l">
                                         <Button size="lg">
                                            <Ticket className="mr-2 h-5 w-5" /> Buy Tickets
                                        </Button>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <Card className="text-center py-12">
                                <CardContent>
                                    <p className="text-muted-foreground">No upcoming matches scheduled for ticket sales. Please check back soon.</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
                <div className="lg:col-span-1">
                     <h2 className="text-2xl font-headline font-bold mb-4">Season Tickets</h2>
                     <Card className="sticky top-24 shadow-xl">
                        <div className="relative h-48 w-full">
                            <Image src="https://placehold.co/600x400.png" data-ai-hint="stadium crowd" alt="Crowd cheering" layout="fill" objectFit="cover" className="rounded-t-lg" />
                        </div>
                        <CardHeader>
                            <CardTitle className="font-headline">2024/25 Season Pass</CardTitle>
                            <CardDescription>Become a true part of the club. Access to all home league games.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold text-primary">R1200.00</p>
                            <ul className="text-sm text-muted-foreground mt-4 space-y-1">
                                <li className="flex items-center gap-2">✔️ All 15 home league matches</li>
                                <li className="flex items-center gap-2">✔️ 10% off merchandise</li>
                                <li className="flex items-center gap-2">✔️ Priority for cup tickets</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Buy Season Pass</Button>
                        </CardFooter>
                     </Card>
                </div>
            </div>
        </div>
    );
}
