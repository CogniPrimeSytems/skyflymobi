
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, Search, X, Globe, Bell, LogOut, User as UserIcon, LayoutDashboard, ArrowRight, Ticket, Newspaper } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Icons } from './icons';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuFooter
} from "@/components/ui/dropdown-menu"
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useLocalization } from '@/hooks/use-localization';
import { useIsMobile } from '@/hooks/use-mobile';
import { notifications } from '@/lib/placeholder-data';

const navLinksLeft = [
  { href: '/news', labelKey: 'news' },
  { href: '/matches', labelKey: 'matches' },
  { href: '/team', labelKey: 'team' },
];

const navLinksRight = [
  { href: '/store', labelKey: 'store' },
  { href: '/tickets', labelKey: 'tickets' },
  { href: '/fan-zone', labelKey: 'fanZone' },
]

const allNavLinks = [...navLinksLeft, ...navLinksRight];


export function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();
  const { setLocale, t } = useLocalization();
  const isMobile = useIsMobile();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  }

  if (!isMounted) {
    // Return a placeholder or null to avoid rendering on the server
    // which could contribute to hydration mismatches.
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-card text-card-foreground shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Placeholder for server render */}
                </div>
            </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card text-card-foreground shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
             <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:w-[320px] bg-card p-0">
                  <SheetHeader className="p-4 border-b">
                    <SheetTitle className="sr-only">{t('menu')}</SheetTitle>
                     <div className="flex items-center justify-between">
                      <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                        <Icons.logo className="h-8 w-8" />
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-6 w-6" />
                      </Button>
                    </div>
                  </SheetHeader>
                <div className="flex flex-col h-full">
                  <nav className="flex-1 flex flex-col p-4 space-y-2">
                    {user && (
                       <Link
                        href="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-muted',
                          pathname.startsWith('/dashboard') ? 'bg-muted text-primary' : 'text-foreground'
                        )}
                      >
                        {t('dashboard')}
                      </Link>
                    )}
                    {allNavLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-muted',
                          pathname.startsWith(link.href) ? 'bg-muted text-primary' : 'text-foreground'
                        )}
                      >
                        {t(link.labelKey as any)}
                      </Link>
                    ))}
                  </nav>
                  <div className="p-4 border-t">
                    {user ? (
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                                </Avatar>
                                <span className="text-sm font-medium">{user.displayName ?? user.email}</span>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                                <LogOut className="h-5 w-5" />
                            </Button>
                        </div>
                    ) : (
                      <Button asChild className="w-full" variant="default" size="sm" onClick={() => setMobileMenuOpen(false)}>
                        <Link href="/login">{t('login')}</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <div className="hidden md:flex" />
          </div>

          <nav className="hidden md:flex items-center justify-center gap-6 text-nowrap">
            {navLinksLeft.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname.startsWith(link.href) ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {t(link.labelKey as any)}
              </Link>
            ))}
             <Link href="/" className="flex items-center gap-2">
                <Icons.logo className="h-12 w-12" />
            </Link>
            {navLinksRight.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname.startsWith(link.href) ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {t(link.labelKey as any)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2 md:gap-4">
            <div className="hidden md:flex items-center gap-2 border rounded-md p-1">
              <Input type="search" placeholder={t('search')} className="h-8 border-none focus-visible:ring-0" />
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="hidden md:inline-flex relative" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary animate-pulse" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80" align="end">
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {notifications.map(notification => (
                    <DropdownMenuItem key={notification.id} className="flex items-start gap-2">
                      <div className="flex-shrink-0">
                         {notification.icon === 'goal' && <Icons.logo className="h-6 w-6"/>}
                         {notification.icon === 'ticket' && <Ticket className="h-6 w-6 text-primary"/>}
                         {notification.icon === 'news' && <Newspaper className="h-6 w-6 text-primary"/>}
                      </div>
                      <div className="flex-1">
                          <p className="text-sm font-medium whitespace-normal">{notification.message}</p>
                          <p className="text-xs text-muted-foreground">{notification.time}</p>
                      </div>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="#" className="flex items-center justify-center text-sm text-primary">
                      View all notifications <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden md:inline-flex" aria-label="Select Language">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => setLocale('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLocale('ss')}>siSwati</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLocale('zu')}>Zulu</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="hidden md:flex items-center gap-2">
              {loading ? null : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                       <Avatar className="h-8 w-8">
                        <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                        <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                     <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName ?? 'User'}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>{t('dashboard')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => logout()}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>{t('logout')}</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild variant="outline" size="sm">
                  <Link href="/login">{t('login')}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
