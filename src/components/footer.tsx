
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
              <Icons.logo width={64} height={64} />
              <span className="font-headline text-xl font-bold">Skyfly.mobi</span>
            </Link>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="font-headline font-semibold mb-4">Eswatini Football</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/football/efa" className="hover:text-primary transition-colors">EFA Portal</Link></li>
              <li><Link href="/football/ple" className="hover:text-primary transition-colors">PLE Portal</Link></li>
              <li><Link href="/tickets" className="hover:text-primary transition-colors">E-Ticketing</Link></li>
              <li><Link href="/betting" className="hover:text-primary transition-colors">Skybet</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/ecommerce" className="hover:text-primary transition-colors">E-commerce</Link></li>
              <li><Link href="/finance" className="hover:text-primary transition-colors">Finance & Insurance</Link></li>
              <li><Link href="/wallet" className="hover:text-primary transition-colors">In-App Wallet</Link></li>
              <li><Link href="/transport" className="hover:text-primary transition-colors">Transport</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/merchants" className="hover:text-primary transition-colors">Merchants Portal</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="font-headline font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-2">Subscribe for the latest updates.</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" variant="destructive">Subscribe</Button>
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
           <p className="text-sm text-muted-foreground text-center">&copy; {new Date().getFullYear()} Skyfly.mobi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
