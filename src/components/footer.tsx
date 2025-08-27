
'use client';

import Link from 'next/link';
import { Icons } from './icons';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import { useLocalization } from '@/hooks/use-localization';

export function Footer() {
  const { t } = useLocalization();

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
         <div className="flex flex-col items-center text-center mb-8">
            <Link href="/" className="flex flex-col items-center gap-2 mb-4">
              <Icons.logo width={128} height={48} />
            </Link>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="font-headline font-semibold mb-4">{t('eswatiniFootball')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/football/efa" className="hover:text-primary transition-colors">{t('efaPortal')}</Link></li>
              <li><Link href="/football/ple" className="hover:text-primary transition-colors">{t('plePortal')}</Link></li>
               <li><Link href="/football/ple-webapp" className="hover:text-primary transition-colors">{t('pleWebApp')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">{t('services')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/ecommerce" className="hover:text-primary transition-colors">{t('ecommerce')}</Link></li>
              <li><Link href="/finance" className="hover:text-primary transition-colors">{t('finance')}</Link></li>
              <li><Link href="/wallet" className="hover:text-primary transition-colors">{t('wallet')}</Link></li>
              <li><Link href="/transport" className="hover:text-primary transition-colors">{t('transport')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">{t('contactUs')}</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">{t('privacyPolicy')}</Link></li>
              <li><Link href="/merchants" className="hover:text-primary transition-colors">{t('merchantsPortal')}</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="font-headline font-semibold mb-4">{t('newsletter')}</h4>
            <p className="text-sm text-muted-foreground mb-2">{t('newsletterSub')}</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder={t('yourEmail')} className="bg-background" />
              <Button type="submit">{t('subscribe')}</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="YouTube"><Youtube className="h-5 w-5 hover:text-primary transition-colors" /></a>
          </div>
           <p className="text-sm text-muted-foreground text-center">&copy; {new Date().getFullYear()} Skyfly.mobi. {t('allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}
