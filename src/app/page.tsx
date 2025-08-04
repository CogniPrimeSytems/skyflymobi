
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Ticket,
  Shirt,
  Newspaper,
  Shield,
  Twitter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import { news as newsData, matches, products, socialPosts as socialPostsData } from '@/lib/placeholder-data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useLocalization } from '@/hooks/use-localization';
import { useEffect, useState } from 'react';

const NewsCarouselItem = ({ article }: { article: (typeof newsData)[0] }) => {
    const [date, setDate] = useState('');
    useEffect(() => {
        setDate(new Date(article.date).toLocaleDateString());
    }, [article.date]);

    return (
      <CarouselItem className="md:basis-1/2 lg:basis-1/3">
        <div className="p-1 h-full">
        <Link
          href={`/news/${article.slug}`}
          className="group block h-full"
          >
            <Card className="overflow-hidden h-full shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/80 backdrop-blur-sm flex flex-col">
            <div className="relative h-48 w-full">
                <Image
                src={article.imageUrl}
                alt={article.title}
                data-ai-hint={article.imageHint}
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <CardContent className="p-4 flex flex-col flex-grow">
                <Badge variant="destructive" className="mb-2 w-fit">{article.category}</Badge>
                <h3 className="text-lg font-headline font-semibold group-hover:text-primary transition-colors flex-grow">
                {article.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                {article.summary}
                </p>
                <p className="text-xs text-muted-foreground mt-4">{date || '...'}</p>
            </CardContent>
            </Card>
        </Link>
        </div>
      </CarouselItem>
    );
}

const SocialPostCard = ({ post }: { post: (typeof socialPostsData)[0] }) => {
    const [timestamp, setTimestamp] = useState('');
    useEffect(() => {
        setTimestamp(new Date(post.timestamp).toLocaleString());
    }, [post.timestamp]);

    return (
        <Card className="flex flex-col p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-start mb-4">
            <div className="flex-shrink-0">
                <Icons.logo className="h-10 w-10" />
            </div>
            <div className="ml-4">
                <div className="flex items-center">
                <p className="font-bold font-headline">Mbabane Highlanders</p>
                <Twitter className="h-4 w-4 ml-2 text-blue-500" />
                </div>
                <p className="text-sm text-muted-foreground">@MbabaneHFC</p>
            </div>
            </div>
            <p className="text-sm flex-1">{post.content}</p>
            {post.imageUrl && (
                <div className="mt-4 rounded-lg overflow-hidden h-40 relative">
                <Image src={post.imageUrl} data-ai-hint={post.imageHint} alt="Social media image" layout="fill" objectFit="cover" />
                </div>
            )}
            <p className="text-xs text-muted-foreground mt-4">{timestamp || '...'}</p>
        </Card>
    );
};


export default function Home() {
  const upcomingMatch = matches.find(m => m.status === 'Upcoming');
  const recentResult = matches.find(m => m.status !== 'Upcoming');
  const { t } = useLocalization();
  const [upcomingMatchDate, setUpcomingMatchDate] = useState('');
  const [recentResultDate, setRecentResultDate] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (upcomingMatch) {
      setUpcomingMatchDate(new Date(upcomingMatch.date).toLocaleString());
    }
    if (recentResult) {
      setRecentResultDate(new Date(recentResult.date).toLocaleDateString());
    }
  }, [upcomingMatch, recentResult]);


  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-primary-foreground bg-gray-900">
          <Image
            src="/heroimage.jpg"
            alt="Mbabane Highlanders team"
            data-ai-hint="team photo"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            className="absolute inset-0 z-0 opacity-30"
          />
          <div className="relative z-10 text-center p-4">
            <Icons.logo className="h-40 w-40 mx-auto mb-4" />
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-primary">
              Mbabane Highlanders AM Football Club
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white">
              {t('heroSlogan')}
            </p>
            <Link href="/tickets">
              <Button className="mt-8" size="lg">
                {t('getTickets')} <Ticket className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Match Center */}
           <section className="py-12 md:py-20">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-10 text-white">
              {t('matchCenter')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingMatch && (
                <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6">
                  <h3 className="font-headline text-2xl text-center text-primary mb-4">{t('upcomingMatch')}</h3>
                  <div className="flex justify-around items-center mb-6">
                    <div className="flex flex-col items-center gap-2 text-primary-foreground">
                      <Icons.logo className="h-16 w-16" />
                      <p className="font-bold mt-2 text-center text-white">{upcomingMatch.homeTeam}</p>
                    </div>
                    <span className="text-3xl font-bold text-primary">VS</span>
                    <div className="flex flex-col items-center gap-2 text-primary-foreground">
                       <Shield className="h-16 w-16 text-white" />
                      <p className="font-bold mt-2 text-center text-white">{upcomingMatch.awayTeam}</p>
                    </div>
                  </div>
                  <div className="text-center space-y-2 text-white/80">
                    <p className="flex items-center justify-center gap-2 text-white">
                      <Calendar className="h-4 w-4 text-primary" /> {isMounted ? upcomingMatchDate : '...'}
                    </p>
                    <p className="text-white">{upcomingMatch.venue}</p>
                  </div>
                  <Link href="/tickets">
                    <Button asChild className="w-full mt-6 bg-primary/10 border-primary/50 border text-white hover:bg-primary/20" variant="outline">
                      <a>{t('matchDetails')}</a>
                    </Button>
                  </Link>
                </div>
              )}
              {recentResult && (
                 <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6">
                  <h3 className="font-headline text-2xl text-center text-primary mb-4">{t('recentResult')}</h3>
                  <div className="flex justify-around items-center mb-6">
                    <div className="flex flex-col items-center gap-2 text-primary-foreground">
                      <Icons.logo className="h-16 w-16" />
                      <p className="font-bold mt-2 text-center text-white">{recentResult.homeTeam}</p>
                    </div>
                    <span className="text-5xl font-bold text-white">{recentResult.score}</span>
                     <div className="flex flex-col items-center gap-2 text-primary-foreground">
                      <Shield className="h-16 w-16 text-white" />
                      <p className="font-bold mt-2 text-center text-white">{recentResult.awayTeam}</p>
                    </div>
                  </div>
                   <div className="text-center space-y-2 text-white/80">
                    <p className="flex items-center justify-center gap-2 text-white">
                      <Calendar className="h-4 w-4 text-primary" /> {isMounted ? recentResultDate : '...'}
                    </p>
                     <p className="text-white">{recentResult.venue}</p>
                  </div>
                  <Link href="/matches">
                    <Button asChild className="w-full mt-6 bg-primary/10 border-primary/50 border text-white hover:bg-primary/20" variant="outline">
                      <a>{t('viewHighlights')}</a>
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Latest News */}
          <section className="relative py-12 md:py-16 bg-card rounded-lg p-6 md:p-10 overflow-hidden">
             <Image
                src="/somhlolo.jpg"
                alt="Somhlolo stadium background"
                data-ai-hint="stadium background"
                layout="fill"
                objectFit="cover"
                className="absolute inset-0 z-0 opacity-20"
            />
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-3xl font-headline font-bold">{t('latestNews')}</h2>
                <Button asChild variant="link">
                  <Link href="/news">
                    {t('viewAllNews')} <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
              <Carousel
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent>
                  {newsData.map((article) => (
                    <NewsCarouselItem key={article.id} article={article} />
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex" />
                <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex" />
              </Carousel>
            </div>
          </section>

          {/* Quick Links */}
          <section className="py-12 md:py-16">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Link href="/tickets" className="group block">
                    <div className="text-center p-8 h-full bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl">
                        <Ticket className="h-12 w-12 mx-auto text-primary group-hover:scale-110 transition-transform duration-300"/>
                        <h3 className="mt-4 text-2xl font-headline font-bold text-white">{t('buyTickets')}</h3>
                        <p className="mt-2 text-white/80">{t('buyTicketsSub')}</p>
                    </div>
                </Link>
                 <Link href="/store" className="group block">
                    <div className="text-center p-8 h-full bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl">
                        <Shirt className="h-12 w-12 mx-auto text-primary group-hover:scale-110 transition-transform duration-300"/>
                        <h3 className="mt-4 text-2xl font-headline font-bold text-white">{t('teamStore')}</h3>
                        <p className="mt-2 text-white/80">{t('teamStoreSub')}</p>
                    </div>
                </Link>
                 <Link href="/fan-zone" className="group block">
                    <div className="text-center p-8 h-full bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl">
                        <Newspaper className="h-12 w-12 mx-auto text-primary group-hover:scale-110 transition-transform duration-300"/>
                        <h3 className="mt-4 text-2xl font-headline font-bold text-white">{t('fanZone')}</h3>
                        <p className="mt-2 text-white/80">{t('fanZoneSub')}</p>
                    </div>
                </Link>
             </div>
          </section>

          {/* Social Feed */}
          <section className="py-12 md:py-16">
            <h2 className="text-3xl font-headline font-bold text-center mb-8">{t('fromTheSidelines')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialPostsData.map((post) => (
                <SocialPostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

    
