
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, MessageSquare, Star, ArrowRight } from 'lucide-react';

export default function FanZonePage() {
  const fanPhotos = [
    { id: 1, src: 'https://placehold.co/600x400.png', alt: 'Fans at a match', hint: 'fans celebrating' },
    { id: 2, src: 'https://placehold.co/600x400.png', alt: 'Fan with a flag', hint: 'soccer fan' },
    { id: 3, src: 'https://placehold.co/600x400.png', alt: 'Tifo display', hint: 'stadium tifo' },
    { id: 4, src: 'https://placehold.co/600x400.png', alt: 'Young fan', hint: 'child soccer' },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Fan Zone</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          This is your space! Connect with fellow supporters, share your moments, and get exclusive content.
        </p>
      </div>
      <Card className="mb-12 bg-primary text-primary-foreground shadow-2xl">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-headline font-bold flex items-center gap-2">
              <Star className="h-8 w-8" />
              Become a Member
            </h2>
            <CardDescription className="text-primary-foreground/80 mt-2">
              Unlock exclusive content, get early access to tickets, and receive discounts on merchandise.
            </CardDescription>
          </div>
          <Link href="/membership">
            <Button asChild variant="secondary" size="lg" className="flex-shrink-0">
              <a>Join Now <ArrowRight className="ml-2" /></a>
            </Button>
          </Link>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-primary" />
            Fan Forums
          </h2>
          <div className="space-y-4">
            {['Match Day Talk', 'Transfer Rumors', 'Player of the Season Debate', 'Classic Matches'].map((forum) => (
              <Card key={forum} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-headline font-semibold">{forum}</h3>
                    <p className="text-sm text-muted-foreground">Join the conversation</p>
                  </div>
                  <Button variant="outline" size="sm">View Forum</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
            <Camera className="h-8 w-8 text-primary" />
            Fan Gallery
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {fanPhotos.map(photo => (
              <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden group">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  data-ai-hint={photo.hint}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-bold">View Photo</span>
                </div>
              </div>
            ))}
          </div>
           <Button className="w-full mt-4">Submit Your Photo</Button>
        </div>
      </div>
    </div>
  );
}
