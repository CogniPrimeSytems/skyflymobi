
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Ticket,
  Users,
  Newspaper,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { news as newsData } from '@/lib/placeholder-data';
import { useLocalization } from '@/hooks/use-localization';

export default function Home() {
  const { t } = useLocalization();
  const latestNews = newsData[0];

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
            <Link href="/news">
              <Button size="lg" className="mt-8">
                Read More <Newspaper className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Registrations Section */}
           <section className="py-12 md:py-20">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-10 text-white">
              {t('registrations')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center">
                  <Shield className="h-16 w-16 text-primary mb-4" />
                  <h3 className="font-headline text-2xl text-primary mb-4">Patrons</h3>
                  <p className="text-white/80 flex-grow">Become a patron of the club and enjoy exclusive benefits and recognition for your support.</p>
                   <Link href="/membership" className='w-full'>
                    <Button className="w-full mt-6" variant="outline">
                      Become a Patron
                    </Button>
                  </Link>
                </div>
                <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center">
                  <Users className="h-16 w-16 text-primary mb-4" />
                  <h3 className="font-headline text-2xl text-primary mb-4">Supporters &amp; Fans</h3>
                  <p className="text-white/80 flex-grow">Join the official Highlanders family. Register as a supporter to get exclusive updates, connect with other fans, and show your pride.</p>
                  <Link href="/fan-zone" className='w-full'>
                    <Button className="w-full mt-6" variant="outline">
                      Register Now
                    </Button>
                  </Link>
                </div>
                 <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center">
                   <Newspaper className="h-16 w-16 text-primary mb-4" />
                  <h3 className="font-headline text-2xl text-primary mb-4">Latest News &amp; Newsletters</h3>
                   <p className="text-white/80 flex-grow">Stay informed with the latest club news, match reports, and transfer updates. Sign up for our newsletter to get it all delivered to your inbox.</p>
                  <Link href="/news" className='w-full'>
                    <Button className="w-full mt-6" variant="outline">
                        Read More
                    </Button>
                  </Link>
                </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
