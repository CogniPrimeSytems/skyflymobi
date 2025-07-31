import { notFound } from 'next/navigation';
import Image from 'next/image';
import { players } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function PlayerProfilePage({ params }: { params: { id: string } }) {
  const player = players.find((p) => p.id.toString() === params.id);

  if (!player) {
    notFound();
  }

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Card className="overflow-hidden shadow-xl sticky top-24">
              <div className="relative aspect-square">
                 <Image
                    src={player.imageUrl}
                    alt={`Portrait of ${player.name}`}
                    data-ai-hint={player.imageHint}
                    layout="fill"
                    objectFit="cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                     <h1 className="text-4xl font-headline font-bold text-white">{player.name}</h1>
                     <p className="text-2xl font-semibold text-primary">{`#${player.number}`}</p>
                  </div>
              </div>
            </Card>
             <Card className="shadow-xl mt-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Recent Form</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center gap-2">
                    {player.form.map((res, i) => {
                        if (res === 'W') return <div key={i} className="h-10 w-10 flex items-center justify-center rounded-full bg-green-500/20 text-green-500" title="Win"><TrendingUp className="h-5 w-5"/></div>
                        if (res === 'L') return <div key={i} className="h-10 w-10 flex items-center justify-center rounded-full bg-red-500/20 text-red-500" title="Loss"><TrendingDown className="h-5 w-5"/></div>
                        return <div key={i} className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-500/20 text-gray-500" title="Draw"><Minus className="h-5 w-5"/></div>
                    })}
                </CardContent>
             </Card>
          </div>
          <div className="md:col-span-2">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Player Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Position</h3>
                    <p className="text-lg">{player.position}</p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Biography</h3>
                    <p className="text-lg text-foreground/80">{player.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8 shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Career Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
                  {Object.entries(player.stats).map(([key, value]) => (
                    <div key={key} className="bg-muted/50 p-4 rounded-lg">
                      <p className="text-3xl font-bold text-primary">{value}</p>
                      <p className="text-sm font-semibold text-muted-foreground">{key}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

             <Card className="mt-8 shadow-xl">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Match History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Opponent</TableHead>
                                <TableHead>Result</TableHead>
                                <TableHead className="text-right">Performance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {player.matchHistory.map((match, i) => (
                                <TableRow key={i}>
                                <TableCell>{match.opponent}</TableCell>
                                <TableCell>{match.result}</TableCell>
                                <TableCell className="text-right">{match.performance}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
