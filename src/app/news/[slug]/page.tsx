import { notFound } from 'next/navigation';
import Image from 'next/image';
import { news } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calendar, User } from 'lucide-react';

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = news.find((p) => p.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <article>
          <header className="mb-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
               <Badge variant="destructive">{article.category}</Badge>
               <div className="flex items-center gap-2">
                   <Calendar className="h-4 w-4" />
                   <span>{new Date(article.date).toLocaleDateString()}</span>
               </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{article.title}</h1>
            <p className="text-lg text-muted-foreground">{article.summary}</p>
          </header>

          <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8">
            <Image
              src={article.imageUrl}
              alt={article.title}
              data-ai-hint={article.imageHint}
              layout="fill"
              objectFit="cover"
            />
          </div>

          <div className="prose prose-lg max-w-none text-foreground/90">
            <p>{article.content}</p>
          </div>
        </article>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Video Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">Video coming soon</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Player of the Match Poll</CardTitle>
            </CardHeader>
            <CardContent>
              <form>
                <RadioGroup defaultValue="sipho-dlamini" className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sipho-dlamini" id="p1" />
                    <Label htmlFor="p1">Sipho Dlamini</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="themba-mabuza" id="p2" />
                    <Label htmlFor="p2">Themba Mabuza</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bongani-shongwe" id="p3" />
                    <Label htmlFor="p3">Bongani Shongwe</Label>

                  </div>
                </RadioGroup>
                <Button className="w-full">Vote</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
