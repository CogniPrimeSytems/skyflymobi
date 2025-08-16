
import Link from 'next/link';
import Image from 'next/image';
import { players } from '@/lib/placeholder-data';
import { Card, CardContent } from '@/components/ui/card';

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Meet the Team</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The heart and soul of Mbabane Highlanders AM FC. Get to know our players.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {players.map((player) => (
          <Link
            key={player.id}
            href={`/team/${player.id}`}
            className="group block"
            >
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
              <div className="relative aspect-square">
                <Image
                  src={player.imageUrl}
                  alt={`Portrait of ${player.name}`}
                  data-ai-hint={player.imageHint}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                 <div className="absolute top-0 right-0 bg-primary text-primary-foreground h-12 w-12 flex items-center justify-center font-bold text-xl rounded-bl-lg">
                  {player.number}
                </div>
              </div>
              <CardContent className="p-4 text-center">
                <h3 className="text-xl font-headline font-bold group-hover:text-primary transition-colors">
                  {player.name}
                </h3>
                <p className="text-muted-foreground">{player.position}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
