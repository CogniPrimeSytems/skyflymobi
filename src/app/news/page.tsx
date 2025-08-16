
import Link from 'next/link';
import Image from 'next/image';
import { news } from '@/lib/placeholder-data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export default function NewsPage() {
  const sortedNews = [...news].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Latest News</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stay up to date with the latest stories from Mbabane Highlanders AM FC.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedNews.map((article) => (
          <Link
            key={article.id}
            href={`/news/${article.slug}`}
            className="group block"
            >
            <Card className="overflow-hidden h-full flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-56 w-full">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  data-ai-hint={article.imageHint}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-center mb-2">
                    <Badge variant="destructive">{article.category}</Badge>
                    <p className="text-xs text-muted-foreground">{new Date(article.date).toLocaleDateString()}</p>
                </div>
                <h3 className="text-lg font-headline font-semibold group-hover:text-primary transition-colors flex-1">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                  {article.summary}
                </p>
                <div className="mt-4 text-sm font-semibold text-primary flex items-center group-hover:underline">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
