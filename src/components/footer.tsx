
'use client';

import Link from 'next/link';
import { Icons } from './icons';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Twitter, Facebook, Instagram, Youtube, ChevronDown } from 'lucide-react';
import { useLocalization } from '@/hooks/use-localization';
import { useIsMobile } from '@/hooks/use-mobile';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

export function Footer() {
  const { t } = useLocalization();
  const isMobile = useIsMobile();

  const quickLinks = (
    <ul className="space-y-2 text-sm">
      <li><Link
        href="/news"
        className="hover:text-primary transition-colors"
        >{t('news')}</Link></li>
      <li><Link
        href="/matches"
        className="hover:text-primary transition-colors"
        >{t('matches')}</Link></li>
      <li><Link
        href="/team"
        className="hover:text-primary transition-colors"
        >{t('team')}</Link></li>
      <li><Link
        href="/tickets"
        className="hover:text-primary transition-colors"
        >{t('tickets')}</Link></li>
    </ul>
  );

  const moreLinks = (
     <ul className="space-y-2 text-sm">
        <li><Link
          href="/history"
          className="hover:text-primary transition-colors"
          >{t('clubHistory')}</Link></li>
        <li><Link
          href="/fan-zone"
          className="hover:text-primary transition-colors"
          >{t('fanZone')}</Link></li>
        <li><Link
          href="/membership"
          className="hover:text-primary transition-colors"
          >{t('membership')}</Link></li>
        <li><Link
          href="/store"
          className="hover:text-primary transition-colors"
          >{t('store')}</Link></li>
        <li><Link
          href="/contact"
          className="hover:text-primary transition-colors"
          >{t('contactUs')}</Link></li>
        <li><Link
          href="/privacy-policy"
          className="hover:text-primary transition-colors"
          >{t('privacyPolicy')}</Link></li>
    </ul>
  );

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
         <div className="flex flex-col items-center text-center mb-8">
            <Link href="/" className="flex flex-col items-center gap-2 mb-4">
              <Icons.logo className="h-16 w-16" />
              <span className="font-headline text-xl font-bold">Mbabane Highlanders AM FC</span>
            </Link>
            <p className="text-lg font-bold text-primary">Gwaza Nkuzi!</p>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* {isMobile ? (
             <Accordion type="multiple" className="w-full md:col-span-3">
                 <AccordionItem value="quick-links">
                     <AccordionTrigger className="py-2">
                         <h4 className="font-headline font-semibold">{t('quickLinks')}</h4>
                     </AccordionTrigger>
                     <AccordionContent className="pt-2">
                         {quickLinks}
                     </AccordionContent>
                 </AccordionItem>
                 <AccordionItem value="more">
                     <AccordionTrigger className="py-2">
                         <h4 className="font-headline font-semibold">{t('more')}</h4>
                     </AccordionTrigger>
                     <AccordionContent className="pt-2">
                         {moreLinks}
                     </AccordionContent>
                 </AccordionItem>
             </Accordion>
          ) : (
            <>
              <div className="text-center md:text-left">
                <h4 className="font-headline font-semibold mb-4">{t('quickLinks')}</h4>
                {quickLinks}
              </div>
              <div className="text-center md:text-left">
                <h4 className="font-headline font-semibold mb-4">{t('more')}</h4>
                {moreLinks}
              </div>
            </>
          )}

          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-headline font-semibold mb-4 text-center md:text-left">{t('newsletter')}</h4>
            <p className="text-sm text-muted-foreground mb-2 text-center md:text-left">{t('newsletterSub')}</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder={t('yourEmail')} className="bg-background" />
              <Button type="submit" variant="destructive" className="flex-shrink-0">{t('subscribe')}</Button>
            </form>
          </div> */}
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground text-center sm:text-left">&copy; {new Date().getFullYear()} Mbabane Highlanders AM FC. {t('allRightsReserved')}</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="YouTube"><Youtube className="h-5 w-5 hover:text-primary transition-colors" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
