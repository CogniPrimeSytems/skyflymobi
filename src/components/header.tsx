
'use client';

import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { Menu, Search, X, Globe, Bell, LogOut, LayoutDashboard, ArrowRight, ShoppingCart } from 'lucide-react';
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
} from "@/components/ui/dropdown-menu"
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useLocalization } from '@/hooks/use-localization';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const navLinks = [
    { href: '/', label: 'Home' },
    {
        label: 'Eswatini Football',
        sublinks: [
            { href: '/football/efa', label: 'EFA Portal' },
            { href: '/football/ple', label: 'PLE Portal' },
            { href: '/football/ple-webapp', label: 'PLE Web App' },
        ]
    },
     { href: '/store', label: 'Store' },
    {
        label: 'Services',
        sublinks: [
             { href: '/ecommerce', label: 'e-commerce' },
             { href: '/finance', label: 'Finance & Insurance' },
             { href: '/wallet', label: 'In App Wallet' },
             { href: '/transport', label: 'Transport' },
        ]
    },
    {
        label: 'Portals',
        sublinks: [
             { href: '/portal', label: 'Login Portals' },
             { href: '/merchants', label: 'Merchants Portal' },
             { href: '/marketing', label: 'Marketing & Advertising' },
        ]
    },
    { href: '/membership', label: 'Membership' },
];


const UserProfile = () => {
  const { user, loading, logout } = useAuth();
  const { t } = useLocalization();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  }

  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    const name = user?.displayName;
    if (name && name !== 'New User' && !name.startsWith('mock-user-')) return name.substring(0,2).toUpperCase();
    return email.substring(0, 2).toUpperCase();
  }

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center p-2">
      </div>
    );
  }

  return user ? (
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
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <Button asChild size="sm">
      <Link href="/portal">Portals</Link>
    </Button>
  );
};

const LanguageSwitcher = () => {
  const { setLocale, locale } = useLocalization();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Select Language">
          <Globe className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => setLocale('en')}>English {locale === 'en' && ' (Active)'}</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setLocale('ss')}>siSwati {locale === 'ss' && ' (Active)'}</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setLocale('zu')}>Zulu {locale === 'zu' && ' (Active)'}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
           {children && <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>}
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';


export function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-card text-card-foreground shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card text-card-foreground shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
            <div className="flex items-center md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="mr-2" aria-label="Open menu">
                      <Menu className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-full sm:w-[320px] bg-card p-0 flex flex-col">
                    <SheetHeader className="p-4 border-b">
                      <SheetTitle className="sr-only">Menu</SheetTitle>
                      <div className="flex items-center justify-between">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                          <Icons.logo width={96} height={36} />
                        </Link>
                        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                          <X className="h-6 w-6" />
                        </Button>
                      </div>
                    </SheetHeader>
                    <div className="p-4">
                      <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search" className="pl-8" />
                      </div>
                    </div>
                    <nav className="flex-1 flex flex-col p-4 space-y-2 overflow-y-auto">
                      {navLinks.map((link) => {
                        if (link.sublinks) {
                          return (
                            <div key={link.label} className="px-3 py-2">
                              <h3 className="font-semibold">{link.label}</h3>
                              <div className="flex flex-col space-y-2 mt-2">
                                {link.sublinks.map(sublink => (
                                  <Link
                                    key={sublink.href}
                                    href={sublink.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                      'pl-4 pr-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-muted',
                                      pathname.startsWith(sublink.href) && sublink.href !== '/' ? 'bg-muted text-primary' : 'text-foreground'
                                    )}
                                    >
                                    {sublink.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        }
                        return (
                          <Link
                            key={link.href}
                            href={link.href!}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-muted',
                              pathname === link.href ? 'bg-muted text-primary' : 'text-foreground'
                            )}
                            >
                            {link.label}
                          </Link>
                        );
                      })}
                    </nav>
                    <div className="p-4 border-t mt-auto">
                      <div className="flex items-center justify-around">
                        <LanguageSwitcher />
                        <UserProfile />
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
            </div>
            <Link href="/" className="flex items-center gap-2 mr-6">
              <Icons.logo width={128} height={48} />
            </Link>

          <NavigationMenu className="hidden md:flex justify-center flex-1">
            <NavigationMenuList>
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.label}>
                  {link.sublinks ? (
                    <>
                      <NavigationMenuTrigger>
                        {link.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[250px] lg:w-[300px] ">
                          {link.sublinks.map((sublink) => (
                            <ListItem
                              key={sublink.href}
                              href={sublink.href}
                              title={sublink.label}
                            />
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <Link href={link.href!} passHref>
                      <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), pathname === link.href ? "bg-accent text-accent-foreground" : "")}>
                         <span>{link.label}</span>
                      </NavigationMenuLink>
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center justify-end gap-2 md:gap-4 ml-auto">
            <div className="hidden md:flex items-center gap-2 border rounded-md p-1">
              <Input type="search" placeholder="Search" className="h-8 border-none focus-visible:ring-0" />
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Search className="h-4 w-4" />
              </Button>
            </div>

            <div className='hidden md:flex'>
              <LanguageSwitcher />
            </div>
            
            <Button variant="ghost" size="icon" asChild>
                <Link href="/store"><ShoppingCart className="h-5 w-5"/></Link>
            </Button>

            <div className="hidden md:flex items-center gap-2">
              <UserProfile />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

    