
'use client';

import React, { useState, useMemo, useEffect, FormEvent, ChangeEvent } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, CreditCard, DollarSign, Users, PlusCircle, BarChart2, TrendingUp, TrendingDown, Minus, MoreVertical, CheckCircle, XCircle, AlertCircle, User, Edit, Star, Shield, BadgeCheck, Calendar, FileText, Eye, EyeOff, Send, Bot, MessageSquare, Upload } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { news as initialNews, matches as initialMatches, players as initialPlayers } from '@/lib/placeholder-data';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { fanzoneChat, FanzoneChatInput } from '@/ai/flows/fanzone-chat-flow';

const generateSalesData = () => [
  { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
];

const recentSales = [
    { name: "Sipho Dlamini", email: "s.dlamini@example.com", amount: "R1,200.00", type: "Season Ticket"},
    { name: "Thabo Mkhize", email: "t.mkhize@example.com", amount: "R799.99", type: "Home Jersey"},
    { name: "Nandi Zulu", email: "n.zulu@example.com", amount: "R80.00", type: "Match Ticket"},
    { name: "Bongani Shongwe", email: "b.shongwe@example.com", amount: "R249.99", type: "Club Scarf"},
    { name: "Lerato Mokoena", email: "l.mokoena@example.com", amount: "R80.00", type: "Match Ticket"},
]


const AdminDashboard = () => {
  const [news, setNews] = useState(initialNews);
  const [matches, setMatches] = useState(initialMatches);
  const [players, setPlayers] = useState(initialPlayers);
  const [salesData, setSalesData] = useState<any[]>([]);
  
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
    setSalesData(generateSalesData());
  }, []);

  const [editingArticle, setEditingArticle] = useState<any>(null);
  const [editingMatch, setEditingMatch] = useState<any>(null);
  const [editingPlayer, setEditingPlayer] = useState<any>(null);

  const [isAddNewsOpen, setAddNewsOpen] = useState(false);
  const [isAddMatchOpen, setAddMatchOpen] = useState(false);
  const [isAddPlayerOpen, setAddPlayerOpen] = useState(false);

  // Memoize computed values
  const totalRevenue = useMemo(() => isMounted ? salesData.reduce((acc, curr) => acc + curr.total, 0).toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR' }) : "R0.00", [isMounted, salesData]);

  const handleSaveNews = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newArticle = {
        id: editingArticle ? editingArticle.id : Date.now(),
        title: formData.get('title') as string,
        category: formData.get('category') as string,
        date: new Date().toISOString(),
        summary: formData.get('summary') as string,
        content: '',
        slug: (formData.get('title') as string).toLowerCase().replace(/\s+/g, '-'),
        imageUrl: 'https://placehold.co/800x600.png',
        imageHint: 'soccer action'
    };
    if (editingArticle) {
        setNews(news.map(n => n.id === newArticle.id ? newArticle : n));
    } else {
        setNews([newArticle, ...news]);
    }
    setEditingArticle(null);
    setAddNewsOpen(false);
  };
  
  const handleEditNews = (article: any) => {
    setEditingArticle(article);
    setAddNewsOpen(true);
  }

  const handleDeleteNews = (id: number) => {
    setNews(news.filter(n => n.id !== id));
  }

  const handleSaveMatch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newMatch = {
        id: editingMatch ? editingMatch.id : Date.now(),
        homeTeam: formData.get('homeTeam') as string,
        awayTeam: formData.get('awayTeam') as string,
        date: new Date(formData.get('date') as string).toISOString(),
        venue: formData.get('venue') as string,
        status: formData.get('status') as string,
        score: formData.get('status') === 'Upcoming' ? 'TBC' : (formData.get('score') as string)
    };
    if (editingMatch) {
        setMatches(matches.map(m => m.id === newMatch.id ? newMatch : m));
    } else {
        setMatches([newMatch, ...matches]);
    }
    setEditingMatch(null);
    setAddMatchOpen(false);
  };
  
  const handleEditMatch = (match: any) => {
    setEditingMatch(match);
    setAddMatchOpen(true);
  }

  const handleDeleteMatch = (id: number) => {
    setMatches(matches.filter(m => m.id !== id));
  }

  const handleSavePlayer = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newPlayer = {
      ...editingPlayer,
      id: editingPlayer ? editingPlayer.id : Date.now(),
      name: formData.get('name') as string,
      position: formData.get('position') as string,
      number: parseInt(formData.get('number') as string),
      bio: formData.get('bio') as string,
      imageUrl: editingPlayer?.imageUrl || 'https://placehold.co/400x400.png',
      imageHint: editingPlayer?.imageHint || 'player portrait',
      stats: editingPlayer?.stats || {},
      form: editingPlayer?.form || [],
      matchHistory: editingPlayer?.matchHistory || [],
      registrationStatus: formData.get('registrationStatus') as string,
    };
    if (editingPlayer) {
        setPlayers(players.map(p => p.id === newPlayer.id ? newPlayer : p));
    } else {
        setPlayers([newPlayer, ...players]);
    }
    setEditingPlayer(null);
    setAddPlayerOpen(false);
  };

  const handleEditPlayer = (player: any) => {
    setEditingPlayer(player);
    setAddPlayerOpen(true);
  }

  const handleDeletePlayer = (id: number) => {
    setPlayers(players.filter(p => p.id !== id));
  }
  
  if (!isMounted) {
    return (
        <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>
             <p>Loading...</p>
        </div>
    );
  }

  const getMatchName = (matchId: number | null) => {
      if (!matchId) return 'N/A';
      const match = initialMatches.find(m => m.id === matchId);
      return match ? `${match.homeTeam} vs ${match.awayTeam}` : 'Unknown Match';
  }
  
  return (
    <>
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
            <ScrollArea>
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="news">News</TabsTrigger>
                    <TabsTrigger value="matches">Matches</TabsTrigger>
                    <TabsTrigger value="players">Players</TabsTrigger>
                    <TabsTrigger value="users">Users</TabsTrigger>
                </TabsList>
            </ScrollArea>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
               <Dialog>
                 <DialogTrigger asChild>
                    <Card className="cursor-pointer hover:shadow-lg hover:border-primary transition-all">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Total Revenue
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{totalRevenue}</div>
                        <p className="text-xs text-muted-foreground">
                          +20.1% from last month
                        </p>
                      </CardContent>
                    </Card>
                 </DialogTrigger>
                 <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Revenue Breakdown</DialogTitle>
                        <DialogDescription>Details of revenue sources for the last month.</DialogDescription>
                    </DialogHeader>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Source</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>Ticket Sales</TableCell>
                                <TableCell className="text-right">R 125,430.00</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Merchandise</TableCell>
                                <TableCell className="text-right">R 89,210.50</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Memberships</TableCell>
                                <TableCell className="text-right">R 210,800.00</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell className="font-bold">Total</TableCell>
                                <TableCell className="text-right font-bold">R 425,440.50</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                 </DialogContent>
               </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer hover:shadow-lg hover:border-primary transition-all">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Memberships
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+2350</div>
                        <p className="text-xs text-muted-foreground">
                          +180.1% from last month
                        </p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Membership Details</DialogTitle>
                        <DialogDescription>New memberships in the last 30 days.</DialogDescription>
                    </DialogHeader>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Tier</TableHead>
                                <TableHead className="text-right">New Members</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>Gold</TableCell>
                                <TableCell className="text-right">50</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Silver</TableCell>
                                <TableCell className="text-right">250</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Bronze</TableCell>
                                <TableCell className="text-right">2050</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-bold">Total</TableCell>
                                <TableCell className="text-right font-bold">2350</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                  </DialogContent>
                </Dialog>
                <Dialog>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-lg hover:border-primary transition-all">
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Ticket Sales</CardTitle>
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">+12,234</div>
                            <p className="text-xs text-muted-foreground">
                              +19% from last month
                            </p>
                          </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Ticket Sales Details</DialogTitle>
                            <DialogDescription>Ticket sales for recent matches.</DialogDescription>
                        </DialogHeader>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Match</TableHead>
                                    <TableHead className="text-right">Tickets Sold</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                <TableRow>
                                    <TableCell>vs Manzini Wanderers</TableCell>
                                    <TableCell className="text-right">5,432</TableCell>
                                </TableRow>
                                 <TableRow>
                                    <TableCell>vs Green Mamba</TableCell>
                                    <TableCell className="text-right">3,120</TableCell>
                                </TableRow>
                                 <TableRow>
                                    <TableCell>vs Mbabane Swallows</TableCell>
                                    <TableCell className="text-right">3,682</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-bold">Total</TableCell>
                                    <TableCell className="text-right font-bold">12,234</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </DialogContent>
                </Dialog>
                 <Dialog>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-lg hover:border-primary transition-all">
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                              Online Activity
                            </CardTitle>
                            <Activity className="h-4 w-4 text-muted-foreground" />
                          </CardHeader>
                          <CardContent>
                            <div className="text-2xl font-bold">+573</div>
                            <p className="text-xs text-muted-foreground">
                              +201 since last hour
                            </p>
                          </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Online Activity</DialogTitle>
                            <DialogDescription>Website traffic and engagement.</DialogDescription>
                        </DialogHeader>
                         <ResponsiveContainer width="100%" height={250}>
                             <BarChart data={[{name: 'Home', visits: 4300}, {name: 'News', visits: 2100}, {name: 'Store', visits: 1800}, {name: 'Team', visits: 3200}]}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} />
                                <YAxis stroke="#888888" fontSize={12} />
                                <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} contentStyle={{ backgroundColor: 'hsl(var(--background))' }}/>
                                <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </DialogContent>
                 </Dialog>
            </div>
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={salesData}>
                            <XAxis
                            dataKey="name"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            />
                            <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `R${value / 1000}k`}
                            />
                            <Tooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                            />
                            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card className="lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Recent Sales</CardTitle>
                    <CardDescription>
                      You made 265 sales this month.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentSales.map((sale) => (
                           <TableRow key={sale.email}>
                            <TableCell>
                              <div className="font-medium">{sale.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {sale.email}
                              </div>
                            </TableCell>
                            <TableCell>{sale.type}</TableCell>
                            <TableCell className="text-right">{sale.amount}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="news" className="space-y-4">
            <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>News Articles</CardTitle>
                        <CardDescription>Manage your news articles here.</CardDescription>
                    </div>
                    <Dialog open={isAddNewsOpen} onOpenChange={setAddNewsOpen}>
                        <DialogTrigger asChild>
                            <Button onClick={() => setEditingArticle(null)} className="w-full sm:w-auto">
                                <PlusCircle className="mr-2" />
                                Add New Article
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{editingArticle ? 'Edit Article' : 'Add New Article'}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSaveNews}>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="title" className="text-right">Title</Label>
                                        <Input id="title" name="title" defaultValue={editingArticle?.title} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="category" className="text-right">Category</Label>
                                        <Input id="category" name="category" defaultValue={editingArticle?.category} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="summary" className="text-right">Summary</Label>
                                        <Textarea id="summary" name="summary" defaultValue={editingArticle?.summary} className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Save</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead className="hidden sm:table-cell">Category</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {news.map(article => (
                                <TableRow key={article.id}>
                                    <TableCell className="font-medium">{article.title}</TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge variant="outline">{article.category}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{new Date(article.date).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                       <Button variant="ghost" size="sm" onClick={() => handleEditNews(article)}>Edit</Button>
                                        <AlertDialog>
                                          <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Delete</Button>
                                          </AlertDialogTrigger>
                                          <AlertDialogContent>
                                            <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle></AlertDialogHeader>
                                            <AlertDialogDescription>This will permanently delete the article.</AlertDialogDescription>
                                            <AlertDialogFooter>
                                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                                              <AlertDialogAction onClick={() => handleDeleteNews(article.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                          </AlertDialogContent>
                                        </AlertDialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="matches" className="space-y-4">
             <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Matches</CardTitle>
                        <CardDescription>Manage match fixtures and results.</CardDescription>
                    </div>
                     <Dialog open={isAddMatchOpen} onOpenChange={setAddMatchOpen}>
                        <DialogTrigger asChild>
                            <Button onClick={() => setEditingMatch(null)} className="w-full sm:w-auto">
                                <PlusCircle className="mr-2" />
                                Add New Match
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{editingMatch ? 'Edit Match' : 'Add New Match'}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSaveMatch}>
                                <div className="grid gap-4 py-4">
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="homeTeam" className="text-right">Home Team</Label>
                                        <Input id="homeTeam" name="homeTeam" defaultValue={editingMatch?.homeTeam} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="awayTeam" className="text-right">Away Team</Label>
                                        <Input id="awayTeam" name="awayTeam" defaultValue={editingMatch?.awayTeam} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="date" className="text-right">Date</Label>
                                        <Input id="date" name="date" type="datetime-local" defaultValue={editingMatch ? new Date(editingMatch.date).toISOString().substring(0, 16) : ''} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="venue" className="text-right">Venue</Label>
                                        <Input id="venue" name="venue" defaultValue={editingMatch?.venue} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="status" className="text-right">Status</Label>
                                        <Input id="status" name="status" defaultValue={editingMatch?.status} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="score" className="text-right">Score</Label>
                                        <Input id="score" name="score" defaultValue={editingMatch?.score} className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Save</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Match</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {matches.map(match => (
                                <TableRow key={match.id}>
                                    <TableCell className="font-medium">{match.homeTeam} vs {match.awayTeam}</TableCell>
                                    <TableCell>
                                        <Badge variant={match.status === 'Upcoming' ? 'default' : 'secondary'}>{match.status}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{new Date(match.date).toLocaleString()}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" onClick={() => handleEditMatch(match)}>Edit</Button>
                                        <AlertDialog>
                                          <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Delete</Button>
                                          </AlertDialogTrigger>
                                          <AlertDialogContent>
                                            <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle></AlertDialogHeader>
                                            <AlertDialogDescription>This will permanently delete the match.</AlertDialogDescription>
                                            <AlertDialogFooter>
                                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                                              <AlertDialogAction onClick={() => handleDeleteMatch(match.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                          </AlertDialogContent>
                                        </AlertDialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="players" className="space-y-4">
             <Card>
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Players</CardTitle>
                        <CardDescription>Manage player profiles, registration, and match assignments.</CardDescription>
                    </div>
                    <Dialog open={isAddPlayerOpen} onOpenChange={setAddPlayerOpen}>
                        <DialogTrigger asChild>
                             <Button onClick={() => setEditingPlayer(null)} className="w-full sm:w-auto">
                                <PlusCircle className="mr-2" />
                                Add New Player
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{editingPlayer ? 'Edit Player' : 'Add New Player'}</DialogTitle>
                            </DialogHeader>
                           <form onSubmit={handleSavePlayer}>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="name" className="text-right">Name</Label>
                                        <Input id="name" name="name" defaultValue={editingPlayer?.name} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="position" className="text-right">Position</Label>
                                        <Input id="position" name="position" defaultValue={editingPlayer?.position} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="number" className="text-right">Number</Label>
                                        <Input id="number" name="number" type="number" defaultValue={editingPlayer?.number} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="bio" className="text-right">Bio</Label>
                                        <Textarea id="bio" name="bio" defaultValue={editingPlayer?.bio} className="col-span-3" />
                                    </div>
                                     <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="registrationStatus" className="text-right">Registration</Label>
                                        <Input id="registrationStatus" name="registrationStatus" defaultValue={editingPlayer?.registrationStatus} className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Save</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Player</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead>Registration Status</TableHead>
                                <TableHead>Current Match</TableHead>
                                <TableHead>Upcoming</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {players.map(player => (
                                <TableRow key={player.id}>
                                    <TableCell className="font-medium">
                                      <div className="flex items-center gap-3">
                                        <div className="relative h-10 w-10">
                                            <Image src={player.imageUrl} alt={player.name} layout="fill" objectFit="cover" className="rounded-full"/>
                                        </div>
                                        <div>
                                          <p>{player.name}</p>
                                          <p className="text-sm text-muted-foreground">#{player.number}</p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>{player.position}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn(
                                          player.registrationStatus === 'Approved' && 'bg-green-100 text-green-800 border-green-300',
                                          player.registrationStatus === 'Pending' && 'bg-yellow-100 text-yellow-800 border-yellow-300',
                                          player.registrationStatus === 'Not Registered' && 'bg-red-100 text-red-800 border-red-300'
                                        )}>
                                          {player.registrationStatus === 'Approved' && <CheckCircle className="mr-1 h-3 w-3" />}
                                          {player.registrationStatus === 'Pending' && <AlertCircle className="mr-1 h-3 w-3" />}
                                          {player.registrationStatus === 'Not Registered' && <XCircle className="mr-1 h-3 w-3" />}
                                          {player.registrationStatus}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{getMatchName(player.currentMatch)}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1">
                                            {player.upcomingMatches.map(id => (
                                                <Badge key={id} variant="secondary">{getMatchName(id)}</Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                     <TableCell className="text-right">
                                        <DropdownMenu>
                                          <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                              <MoreVertical className="h-4 w-4" />
                                            </Button>
                                          </DropdownMenuTrigger>
                                          <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => handleEditPlayer(player)}>
                                              Edit
                                            </DropdownMenuItem>
                                             <DropdownMenuItem asChild>
                                                <Link href={`/team/${player.id}`}>View Profile</Link>
                                            </DropdownMenuItem>
                                            <AlertDialog>
                                              <AlertDialogTrigger asChild>
                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                  Delete
                                                </DropdownMenuItem>
                                              </AlertDialogTrigger>
                                              <AlertDialogContent>
                                                <AlertDialogHeader>
                                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                  <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the player profile.
                                                  </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                  <AlertDialogAction onClick={() => handleDeletePlayer(player.id)} className="bg-destructive hover:bg-destructive/90">
                                                    Delete
                                                  </AlertDialogAction>
                                                </AlertDialogFooter>
                                              </AlertDialogContent>
                                            </AlertDialog>
                                          </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                   </Table>
                </CardContent>
            </Card>
          </TabsContent>


          <TabsContent value="users" className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>Users</CardTitle>
                    <CardDescription>View and manage website users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead className="hidden sm:table-cell">Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>Admin User</TableCell>
                                <TableCell className="hidden sm:table-cell">admin@example.com</TableCell>
                                <TableCell><Badge>Admin</Badge></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Sipho Dlamini</TableCell>
                                <TableCell className="hidden sm:table-cell">s.dlamini@example.com</TableCell>
                                <TableCell><Badge variant="secondary">User</Badge></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
    </>
  )
}

const UserDashboard = () => {
    const { user, updateUser } = useAuth();
    const [isFlipped, setIsFlipped] = useState(false);
    
    // User profile state
    const [nickname, setNickname] = useState(user?.displayName?.startsWith('mock-user-') ? '' : user?.displayName || '');
    const [profilePic, setProfilePic] = useState<string | null>(user?.photoURL || null);
    const [membershipId, setMembershipId] = useState('');


    const paymentHistory = [
      {id: 1, date: "2024-05-01", amount: "R100.00", description: "Monthly Subscription", status: "Paid"},
      {id: 2, date: "2024-04-01", amount: "R100.00", description: "Monthly Subscription", status: "Paid"},
      {id: 3, date: "2024-03-01", amount: "R100.00", description: "Monthly Subscription", status: "Paid"},
    ]

    useEffect(() => {
        // Generate a random membership ID when the component mounts
        const generateId = () => {
            const randomPart = Math.floor(10000 + Math.random() * 90000);
            setMembershipId(`MHL-${randomPart}`);
        };
        generateId();
    }, []);

    const handleProfilePicChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const newProfilePic = reader.result as string;
                setProfilePic(newProfilePic);
                if (user) {
                    updateUser({ ...user, photoURL: newProfilePic });
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newNickname = e.target.value;
        setNickname(newNickname);
        if (user) {
            updateUser({ ...user, displayName: newNickname });
        }
    }
    
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    return (
        <div>
            <div className="flex items-center justify-between space-y-2 mb-4">
                <h2 className="text-3xl font-bold tracking-tight">Welcome, {nickname || user?.displayName || 'User'}!</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>My Membership</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2">
                                        <Edit className="h-6 w-6"/>
                                        <span>Edit Profile</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Profile</DialogTitle>
                                        <DialogDescription>
                                            Update your nickname or profile picture.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="flex flex-col items-center gap-4">
                                            <Avatar className="h-24 w-24">
                                                <AvatarImage src={profilePic ?? ''} alt="Profile Picture" />
                                                <AvatarFallback><User className="h-10 w-10" /></AvatarFallback>
                                            </Avatar>
                                            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                                                <Upload className="mr-2 h-4 w-4" />
                                                Change Picture
                                            </Button>
                                            <Input 
                                                type="file" 
                                                ref={fileInputRef} 
                                                className="hidden" 
                                                onChange={handleProfilePicChange} 
                                                accept="image/*"
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="name" className="text-right">Name</Label>
                                            <Input id="name" value={nickname} onChange={handleNameChange} placeholder="Enter your display name" className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="email" className="text-right">Email</Label>
                                            <Input id="email" defaultValue={user?.email || ''} disabled className="col-span-3" />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="submit">Save changes</Button>
                                        </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2">
                                        <Star className="h-6 w-6"/>
                                        <span>View Benefits</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                     <DialogHeader>
                                        <DialogTitle>Membership Benefits</DialogTitle>
                                        <DialogDescription>
                                            Here are the benefits for your Gold Tier membership.
                                        </DialogDescription>
                                    </DialogHeader>
                                     <ul className="space-y-2 text-sm list-disc list-inside py-4">
                                        <li>✔️ Season Pass for all home games</li>
                                        <li>✔️ Exclusive signed merchandise</li>
                                        <li>✔️ Meet & Greet with players</li>
                                        <li>✔️ 15% Store Discount</li>
                                        <li>✔️ Monthly newsletter</li>
                                     </ul>
                                </DialogContent>
                            </Dialog>
                             <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2">
                                        <Shield className="h-6 w-6"/>
                                        <span>Membership Details</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                     <DialogHeader>
                                        <DialogTitle>Membership Details</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-2 py-4">
                                      <p className="flex justify-between"><strong>Membership ID:</strong> <span>{membershipId}</span></p>
                                      <p className="flex justify-between"><strong>Member Since:</strong> <span>Jan 1, 2024</span></p>
                                      <p className="flex justify-between"><strong>Tier:</strong> <Badge>Gold</Badge></p>
                                      <p className="flex justify-between"><strong>Next Renewal:</strong> <span>Jan 1, 2025</span></p>
                                    </div>
                                </DialogContent>
                            </Dialog>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2">
                                        <CreditCard className="h-6 w-6"/>
                                        <span>Payment History</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                     <DialogHeader>
                                        <DialogTitle>Payment History</DialogTitle>
                                    </DialogHeader>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Date</TableHead>
                                                <TableHead>Description</TableHead>
                                                <TableHead className="text-right">Amount</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {paymentHistory.map(payment => (
                                                <TableRow key={payment.id}>
                                                    <TableCell>{payment.date}</TableCell>
                                                    <TableCell>{payment.description}</TableCell>
                                                    <TableCell className="text-right">{payment.amount}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </DialogContent>
                            </Dialog>
                        </CardContent>
                    </Card>
                    
                </div>
                 <div className="w-full">
                    <h3 className="text-xl font-bold tracking-tight mb-2">My Digital Card</h3>
                    <div className="aspect-[85.6/53.98] w-full [perspective:1000px]" >
                        <div 
                            className={cn("relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d]", isFlipped && "[transform:rotateY(180deg)]")}
                            onClick={() => setIsFlipped(!isFlipped)}
                        >
                            <div className="absolute inset-0">
                                <Image src="/1.png" alt="Supporter Card Front" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                                <div className="absolute bottom-4 left-4 text-white/80 font-mono text-sm">
                                    <p>{membershipId}</p>
                                </div>
                                <div className="absolute bottom-4 right-4 text-primary text-right">
                                    <p className="font-bold text-lg">{(nickname || user?.displayName || 'CARD HOLDER').toUpperCase()}</p>
                                </div>
                            </div>
                            <div className="absolute inset-0 h-full w-full rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden]">
                               <Image src="/2.png" alt="Supporter Card Back" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                            </div>
                        </div>
                    </div>
                     <p className="text-center text-sm text-muted-foreground mt-2">Click card to flip</p>
                </div>
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
                <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                </div>
                 <p>Loading...</p>
            </div>
        );
    }
  
    const isAdmin = user?.email === 'admin@example.com';
  
    return (
        <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
            {isAdmin ? <AdminDashboard /> : <UserDashboard />}
        </div>
    );
}
    

    

    

    





    

    

    

    

    