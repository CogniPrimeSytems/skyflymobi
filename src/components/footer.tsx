
import Link from 'next/link';
import { Icons } from './icons';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Icons.logo className="h-12 w-12" />
              <span className="font-headline text-lg font-bold hidden sm:inline">Mbabane Highlanders</span>
            </Link>
            <p className="text-sm text-muted-foreground">Ezimnyama Ngenkani!</p>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/news" className="hover:text-primary transition-colors">News</Link></li>
              <li><Link href="/matches" className="hover:text-primary transition-colors">Matches</Link></li>
              <li><Link href="/team" className="hover:text-primary transition-colors">Team</Link></li>
              <li><Link href="/tickets" className="hover:text-primary transition-colors">Tickets</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">More</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/history" className="hover:text-primary transition-colors">Club History</Link></li>
              <li><Link href="/fan-zone" className="hover:text-primary transition-colors">Fan Zone</Link></li>
               <li><Link href="/membership" className="hover:text-primary transition-colors">Membership</Link></li>
              <li><Link href="/store" className="hover:text-primary transition-colors">Store</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="font-headline font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-2">Subscribe to our newsletter for the latest updates.</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" variant="destructive" className="flex-shrink-0">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground text-center sm:text-left">&copy; {new Date().getFullYear()} Mbabane Highlanders AM FC. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="YouTube"><Youtube className="h-5 w-5 hover:text-primary transition-colors" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
