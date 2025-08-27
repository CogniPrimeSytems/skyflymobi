
'use client';

import React, { useState, useMemo, useEffect, FormEvent, ChangeEvent } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, CreditCard, DollarSign, Users, PlusCircle, BarChart2, TrendingUp, TrendingDown, Minus, MoreVertical, CheckCircle, XCircle, AlertCircle, User, Edit, Star, Shield, BadgeCheck, Calendar, FileText, Eye, EyeOff, Send, Bot, MessageSquare, Upload, Newspaper, Globe, Trash2, View, Trophy, Flag, UserCheck, BarChart, HardHat, FilePieChart, Megaphone, CalendarDays, Ticket, UserPlus, FileUp, Package, ShoppingCart, Percent, Truck } from 'lucide-react';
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
import { Bar as RechartsBar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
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
import { useRouter, useSearchParams } from 'next/navigation';
import { allTeams, storeProducts } from '@/lib/placeholder-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Team = typeof allTeams[0];
type Product = typeof storeProducts[0];

const EFADashboard = () => {
    const [isRegistrationOpen, setRegistrationOpen] = useState(false);

    const nationalTeams = [
        { name: "Sihlangu Semnikati (Senior Men's)", players: 25, upcoming: 2, logo: '/sihlangu-logo.png' },
        { name: "Senior Women's National Team", players: 25, upcoming: 1, logo: '/efa-logo.png' },
        { name: "U-23 National Team", players: 30, upcoming: 3, logo: '/efa-logo.png' },
        { name: "U-20 National Team", players: 30, upcoming: 4, logo: '/efa-logo.png' },
        { name: "U-17 National Team", players: 30, upcoming: 2, logo: '/efa-logo.png' },
    ];

    const developmentPrograms = [
        { id: 1, name: "U15 Youth League - Hhohho", region: "Hhohho", participants: 250, status: "Active" },
        { id: 2, name: "Schools Football Program", region: "National", participants: 5000, status: "Active" },
        { id: 3, name: "Women's Football Development", region: "Manzini", participants: 150, status: "Planning" },
        { id: 4, name: "Coaching Certification Course", region: "National", participants: 50, status: "Completed" },
    ]

    return (
        <>
            <div className="flex items-center justify-between space-y-2">
              <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Shield className="h-8 w-8"/>EFA Dashboard</h2>
            </div>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="registrations">Registrations</TabsTrigger>
                    <TabsTrigger value="national_teams">National Teams</TabsTrigger>
                    <TabsTrigger value="development">Development</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Welcome to the EFA Portal</CardTitle>
                            <CardDescription>Oversee and manage the national football ecosystem of Eswatini.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Registered Players</CardTitle>
                                    <Users className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">15,231</div>
                                    <p className="text-xs text-muted-foreground">+1,200 since last season</p>
                                </CardContent>
                             </Card>
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">National Teams</CardTitle>
                                    <Flag className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">5</div>
                                    <p className="text-xs text-muted-foreground">Senior, U23, U20, U17, Women's</p>
                                </CardContent>
                             </Card>
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Active Coaches</CardTitle>
                                    <UserCheck className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">480</div>
                                    <p className="text-xs text-muted-foreground">+25 certified this year</p>
                                </CardContent>
                             </Card>
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Development Programs</CardTitle>
                                    <BarChart className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">12</div>
                                    <p className="text-xs text-muted-foreground">Across all regions</p>
                                </CardContent>
                             </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="registrations">
                     <Card>
                         <CardHeader>
                             <CardTitle>Player & Official Registrations</CardTitle>
                             <CardDescription>Manage and verify all official registrations in the national database.</CardDescription>
                         </CardHeader>
                         <CardContent>
                             <div className="text-right mb-4">
                                <Dialog open={isRegistrationOpen} onOpenChange={setRegistrationOpen}>
                                    <DialogTrigger asChild>
                                        <Button><UserPlus className="mr-2 h-4 w-4" /> New Registration</Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[625px]">
                                        <DialogHeader>
                                            <DialogTitle>New Official Registration</DialogTitle>
                                            <DialogDescription>Fill in the details to register a new player or official.</DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="firstName">First Name</Label>
                                                    <Input id="firstName" placeholder="John" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="lastName">Last Name</Label>
                                                    <Input id="lastName" placeholder="Doe" />
                                                </div>
                                            </div>
                                             <div className="space-y-2">
                                                <Label htmlFor="dob">Date of Birth</Label>
                                                <Input id="dob" type="date" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="role">Role</Label>
                                                    <Select>
                                                        <SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="player">Player</SelectItem>
                                                            <SelectItem value="coach">Coach</SelectItem>
                                                            <SelectItem value="official">Official</SelectItem>
                                                            <SelectItem value="medic">Medic</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                 <div className="space-y-2">
                                                    <Label htmlFor="team">Team / Association</Label>
                                                    <Select>
                                                        <SelectTrigger><SelectValue placeholder="Select a team" /></SelectTrigger>
                                                        <SelectContent>
                                                            {allTeams.map(team => <SelectItem key={team.id} value={team.id.toString()}>{team.name}</SelectItem>)}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="id-doc">ID Document Scan</Label>
                                                <Input id="id-doc" type="file" />
                                            </div>
                                        </div>
                                        <DialogFooter>
                                            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                            <Button type="submit">Save Registration</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                             </div>
                             <p>Registration management table will be available here, showing recent registrations.</p>
                         </CardContent>
                     </Card>
                </TabsContent>
                <TabsContent value="national_teams">
                    <Card>
                        <CardHeader>
                            <CardTitle>National Teams Management</CardTitle>
                            <CardDescription>Manage squads, fixtures, and performance for all national teams.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                           {nationalTeams.map(team => (
                               <Card key={team.name} className="flex flex-col">
                                   <CardHeader className="flex flex-row items-center gap-4">
                                       <Image src={team.logo} alt={team.name} width={48} height={48} />
                                       <div>
                                           <CardTitle>{team.name}</CardTitle>
                                       </div>
                                   </CardHeader>
                                   <CardContent className="flex-grow">
                                       <div className="text-sm text-muted-foreground space-y-2">
                                           <p className="flex justify-between"><span>Squad Size:</span> <b>{team.players}</b></p>
                                           <p className="flex justify-between"><span>Upcoming Matches:</span> <b>{team.upcoming}</b></p>
                                       </div>
                                   </CardContent>
                                   <CardFooter className="flex gap-2">
                                       <Button variant="outline" className="w-full">Manage Squad</Button>
                                       <Button className="w-full">View Details</Button>
                                   </CardFooter>
                               </Card>
                           ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="development">
                    <Card>
                        <CardHeader>
                             <CardTitle>Development Programs</CardTitle>
                             <CardDescription>Oversee all national football development initiatives.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-right mb-4">
                                <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Program</Button>
                            </div>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Program Name</TableHead>
                                        <TableHead>Region</TableHead>
                                        <TableHead>Participants</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {developmentPrograms.map(program => (
                                        <TableRow key={program.id}>
                                            <TableCell className="font-medium">{program.name}</TableCell>
                                            <TableCell>{program.region}</TableCell>
                                            <TableCell>{program.participants}</TableCell>
                                            <TableCell><Badge>{program.status}</Badge></TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    );
};

const PLEDashboard = () => {
    const [pleTeams, setPleTeams] = useState<Team[]>(allTeams);
    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
    const [isEditTeamDialogOpen, setEditTeamDialogOpen] = useState(false);
    
    const router = useRouter();

    const handleEditTeam = (team: Team) => {
      setSelectedTeam(team);
      setEditTeamDialogOpen(true);
    };
    
    const handleSaveTeam = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!selectedTeam) return;

        const formData = new FormData(event.currentTarget);
        const updatedTeam = {
            ...selectedTeam,
            name: formData.get('name') as string,
            city: formData.get('city') as string,
        };
        
        setPleTeams(pleTeams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
        setEditTeamDialogOpen(false);
        setSelectedTeam(null);
    }

    const handleDeleteTeam = (teamId: number) => {
      setPleTeams(pleTeams.filter(t => t.id !== teamId));
    };

    const upcomingFixtures = [
        { id: 1, week: 23, homeTeam: 'Mbabane Swallows', awayTeam: 'Mbabane Highlanders', venue: 'Somhlolo National Stadium', date: '2024-08-24 15:00' },
        { id: 2, week: 23, homeTeam: 'Manzini Wanderers', awayTeam: 'Green Mamba', venue: 'Mavuso Sports Centre', date: '2024-08-25 15:00' },
        { id: 3, week: 23, homeTeam: 'Royal Leopard', awayTeam: 'Young Buffaloes', venue: 'Mayaluka Stadium', date: '2024-08-25 15:00' },
    ];

    const recentResults = [
        { id: 1, week: 22, homeTeam: 'Moneni Pirates', awayTeam: 'Nsingizini Hotspurs', score: '1-1' },
        { id: 2, week: 22, homeTeam: 'Denver Sundowns', awayTeam: 'Madlenya FC', score: '2-0' },
    ];

    const sponsors = [
        { id: 1, name: 'InstaPay', logo: '/instapay-logo.png', tier: 'Title Sponsor', joined: '2023' },
        { id: 2, name: 'Eswatini Mobile', logo: 'https://placehold.co/128x64.png?text=EswatiniMobile', tier: 'Official Partner', joined: '2022' },
        { id: 3, name: 'Puma', logo: 'https://placehold.co/128x64.png?text=Puma', tier: 'Official Supplier', joined: '2024' },
    ]

    return (
        <>
            <div className="flex items-center justify-between space-y-2">
              <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Trophy className="h-8 w-8" />PLE Dashboard</h2>
            </div>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="teams">Teams</TabsTrigger>
                    <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
                    <TabsTrigger value="sponsorships">Sponsorships</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                     <Card>
                        <CardHeader>
                            <CardTitle>Welcome to the PLE Portal</CardTitle>
                            <CardDescription>Manage the Premier League of Eswatini, its teams, fixtures, and commercial activities.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">League Revenue</CardTitle>
                                    <DollarSign className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">R 12,450,000</div>
                                    <p className="text-xs text-muted-foreground">+15% from last season</p>
                                </CardContent>
                             </Card>
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Tickets Sold</CardTitle>
                                    <Ticket className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">150,890</div>
                                    <p className="text-xs text-muted-foreground">+22% from last season</p>
                                </CardContent>
                             </Card>
                              <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Active Sponsorships</CardTitle>
                                    <Megaphone className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{sponsors.length}</div>
                                    <p className="text-xs text-muted-foreground">2 new partners this season</p>
                                </CardContent>
                             </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Upcoming Fixtures</CardTitle>
                                    <CalendarDays className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{upcomingFixtures.length}</div>
                                    <p className="text-xs text-muted-foreground">In the next 7 days</p>
                                </CardContent>
                             </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="teams" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>PLE Teams</CardTitle>
                        <CardDescription>Manage Premier League of Eswatini teams.</CardDescription>
                      </CardHeader>
                      <CardContent>
                         <div className="text-right mb-4">
                            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Team</Button>
                         </div>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Team Name</TableHead>
                                    <TableHead>City</TableHead>
                                    <TableHead>Members</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                              {pleTeams.map(team => (
                                <TableRow key={team.id}>
                                    <TableCell className="font-medium">{team.name}</TableCell>
                                    <TableCell>{team.city}</TableCell>
                                    <TableCell>{team.members.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={team.status === 'Active' ? 'default' : 'destructive'}>{team.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onSelect={() => router.push(`/dashboard/teams/${team.id}`)}>
                                                    <View className="mr-2 h-4 w-4" />View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => handleEditTeam(team)}>
                                                    <Edit className="mr-2 h-4 w-4" />Edit Team
                                                </DropdownMenuItem>
                                                 <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                            <Trash2 className="mr-2 h-4 w-4" />Delete Team
                                                        </DropdownMenuItem>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action cannot be undone. This will permanently delete the team {team.name}.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleDeleteTeam(team.id)}>Delete</AlertDialogAction>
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
                     <Dialog open={isEditTeamDialogOpen} onOpenChange={setEditTeamDialogOpen}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Team: {selectedTeam?.name}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSaveTeam}>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">Name</Label>
                                    <Input id="name" name="name" defaultValue={selectedTeam?.name} className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="city" className="text-right">City</Label>
                                    <Input id="city" name="city" defaultValue={selectedTeam?.city} className="col-span-3" />
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                </TabsContent>
                <TabsContent value="fixtures" className="space-y-4">
                    <Card>
                         <CardHeader>
                            <CardTitle>Fixtures & Results</CardTitle>
                            <CardDescription>Manage the league schedule and enter match results.</CardDescription>
                         </CardHeader>
                         <CardContent className="space-y-6">
                            <div className="text-right">
                                <Button><PlusCircle className="mr-2 h-4 w-4"/> Generate Fixtures</Button>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Upcoming Fixtures (Week {upcomingFixtures[0].week})</h3>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Home Team</TableHead>
                                            <TableHead>Away Team</TableHead>
                                            <TableHead>Venue</TableHead>
                                            <TableHead>Date & Time</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {upcomingFixtures.map(f => (
                                            <TableRow key={f.id}>
                                                <TableCell>{f.homeTeam}</TableCell>
                                                <TableCell>{f.awayTeam}</TableCell>
                                                <TableCell>{f.venue}</TableCell>
                                                <TableCell>{f.date}</TableCell>
                                                <TableCell className="text-right"><Button variant="outline" size="sm">Manage</Button></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                             <div>
                                <h3 className="text-lg font-semibold mb-2">Recent Results (Week {recentResults[0].week})</h3>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Home Team</TableHead>
                                            <TableHead>Score</TableHead>
                                            <TableHead>Away Team</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentResults.map(r => (
                                            <TableRow key={r.id}>
                                                <TableCell>{r.homeTeam}</TableCell>
                                                <TableCell className="font-bold">{r.score}</TableCell>
                                                <TableCell>{r.awayTeam}</TableCell>
                                                <TableCell className="text-right"><Button variant="outline" size="sm">View Report</Button></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                         </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="sponsorships" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Sponsorship Management</CardTitle>
                            <CardDescription>Oversee league partnerships and commercial rights.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                {sponsors.map(sponsor => (
                                     <Card key={sponsor.id}>
                                         <CardHeader className="flex flex-row items-center gap-4">
                                            <Image src={sponsor.logo} alt={sponsor.name} width={96} height={48} className="object-contain" />
                                             <div>
                                                 <CardTitle className="text-xl">{sponsor.name}</CardTitle>
                                                 <Badge>{sponsor.tier}</Badge>
                                             </div>
                                         </CardHeader>
                                         <CardFooter>
                                             <Button variant="outline" size="sm" className="w-full">Manage Sponsor</Button>
                                         </CardFooter>
                                     </Card>
                                ))}
                            </div>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Add New Sponsor</CardTitle>
                                    <CardDescription>Onboard a new commercial partner.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="sponsor-name">Sponsor Name</Label>
                                        <Input id="sponsor-name" placeholder="e.g. Eswatini Beverages"/>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sponsor-tier">Sponsorship Tier</Label>
                                        <Select>
                                            <SelectTrigger><SelectValue placeholder="Select a tier" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="title">Title Sponsor</SelectItem>
                                                <SelectItem value="partner">Official Partner</SelectItem>
                                                <SelectItem value="supplier">Official Supplier</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sponsor-logo">Sponsor Logo</Label>
                                        <Input id="sponsor-logo" type="file" />
                                    </div>
                                    <Button className="w-full">Save Sponsor</Button>
                                </CardContent>
                            </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    );
};

const PLEWebAppDashboard = () => {
    return (
        <>
            <div className="flex items-center justify-between space-y-2">
              <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2"><Newspaper className="h-8 w-8"/>PLE Web App CMS</h2>
            </div>
            <Tabs defaultValue="news" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="news">News & Articles</TabsTrigger>
                    <TabsTrigger value="site_content">Site Content</TabsTrigger>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                </TabsList>
                <TabsContent value="news">
                    <Card>
                        <CardHeader>
                            <CardTitle>News Management</CardTitle>
                            <CardDescription>Create, edit, and publish articles for the PLE Web App.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-right mb-4">
                                <Button><PlusCircle className="mr-2 h-4 w-4"/>Add New Article</Button>
                            </div>
                            <p>News article management table will be here.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    )
};

const MerchantDashboard = () => {
    const merchantProducts = storeProducts.slice(0, 5); // Mock data for one merchant
    const recentOrders = [
        { id: 'ORD-001', date: '2024-08-15', customer: 'J. Doe', total: 799.99, status: 'Shipped' },
        { id: 'ORD-002', date: '2024-08-14', customer: 'S. Smith', total: 249.99, status: 'Shipped' },
        { id: 'ORD-003', date: '2024-08-12', customer: 'M. Johnson', total: 199.99, status: 'Delivered' },
        { id: 'ORD-004', date: '2024-08-11', customer: 'A. Williams', total: 799.99, status: 'Delivered' },
    ];

    return (
        <>
            <div className="flex items-center justify-between space-y-2">
              <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2"><ShoppingCart className="h-8 w-8"/>Merchant Dashboard</h2>
            </div>
            <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="products">Products</TabsTrigger>
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Welcome, Mbabane Highlanders Store!</CardTitle>
                            <CardDescription>Here's a summary of your store's performance.</CardDescription>
                        </CardHeader>
                         <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                                    <DollarSign className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">R 45,231.89</div>
                                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                                </CardContent>
                             </Card>
                             <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Orders</CardTitle>
                                    <ShoppingCart className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">+132</div>
                                    <p className="text-xs text-muted-foreground">+15% from last month</p>
                                </CardContent>
                             </Card>
                              <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                                    <Percent className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">2.3%</div>
                                    <p className="text-xs text-muted-foreground">+0.5% from last month</p>
                                </CardContent>
                             </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Pending Shipments</CardTitle>
                                    <Truck className="h-4 w-4 text-muted-foreground"/>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">5</div>
                                    <p className="text-xs text-muted-foreground">To be shipped by tomorrow</p>
                                </CardContent>
                             </Card>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle>Recent Orders</CardTitle></CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Order ID</TableHead>
                                        <TableHead>Customer</TableHead>
                                        <TableHead>Total</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentOrders.map(order => (
                                        <TableRow key={order.id}>
                                            <TableCell className="font-medium">{order.id}</TableCell>
                                            <TableCell>{order.customer}</TableCell>
                                            <TableCell>R{order.total.toFixed(2)}</TableCell>
                                            <TableCell><Badge>{order.status}</Badge></TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="outline" size="sm">View</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="products">
                    <Card>
                        <CardHeader>
                            <CardTitle>Product Management</CardTitle>
                            <CardDescription>Manage your product listings, inventory, and pricing.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-right mb-4">
                                <Button><PlusCircle className="mr-2 h-4 w-4"/> Add Product</Button>
                            </div>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product Name</TableHead>
                                        <TableHead>SKU</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Stock</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {merchantProducts.map(p => (
                                        <TableRow key={p.id}>
                                            <TableCell className="font-medium flex items-center gap-2">
                                                <Image src={p.image} alt={p.name} width={40} height={40} className="rounded-md" />
                                                {p.name}
                                            </TableCell>
                                            <TableCell>SKU-0{p.id}</TableCell>
                                            <TableCell>R{p.price.toFixed(2)}</TableCell>
                                            <TableCell>{Math.floor(Math.random() * 100) + 20}</TableCell>
                                            <TableCell className="text-right">
                                                 <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem><Edit className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
                                                        <DropdownMenuItem><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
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
            </Tabs>
        </>
    );
};

const UserDashboard = () => {
    const { user, updateUser } = useAuth();
    
    // User profile state
    const [nickname, setNickname] = useState(user?.displayName?.startsWith('mock-user-') ? '' : user?.displayName || '');
    const [profilePic, setProfilePic] = useState<string | null>(user?.photoURL || null);
    const [membershipId, setMembershipId] = useState('');
    const [cardNumber, setCardNumber] = useState('');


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

            let number = '';
            for (let i = 0; i < 4; i++) {
                number += Math.floor(1000 + Math.random() * 9000).toString();
            }
            setCardNumber(number.match(/.{1,4}/g)?.join(' ') || '');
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
                    <div className="aspect-[85.6/54] w-full">
                        <div className="relative h-full w-full">
                           <Image src="/plaincard.png" alt="Skyfly Club Card" layout="fill" objectFit="contain" className="h-full w-full" />
                            <div className="absolute bottom-[23%] right-[8%] w-3/5 text-right">
                                <div className="leading-tight text-black font-semibold">{(nickname || user?.displayName || 'CARD HOLDER').toUpperCase()}</div>
                            </div>
                            <div className="absolute bottom-[16%] right-[8%] text-xs tracking-wider text-black">
                                {cardNumber}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const DashboardContent = () => {
    const searchParams = useSearchParams();
    const portal = searchParams.get('portal');
    const { user } = useAuth();
    
    // Default to user dashboard if not an admin or no specific portal
    if (user?.email !== 'admin@example.com') {
        return <UserDashboard />;
    }

    switch(portal) {
        case 'efa':
            return <EFADashboard />;
        case 'ple':
            return <PLEDashboard />;
        case 'ple-webapp':
            return <PLEWebAppDashboard />;
        case 'merchant':
            return <MerchantDashboard />;
        default:
            // A generic admin dashboard or a selection screen can be shown here
             return (
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Admin Portal</h2>
                    <p className="text-muted-foreground">Please select a portal to manage.</p>
                     <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/dashboard?portal=efa">
                            <Card className="hover:bg-muted">
                                <CardHeader><CardTitle>EFA Dashboard</CardTitle></CardHeader>
                            </Card>
                        </Link>
                         <Link href="/dashboard?portal=ple">
                            <Card className="hover:bg-muted">
                                <CardHeader><CardTitle>PLE Dashboard</CardTitle></CardHeader>
                            </Card>
                        </Link>
                         <Link href="/dashboard?portal=ple-webapp">
                            <Card className="hover:bg-muted">
                                <CardHeader><CardTitle>PLE Web App CMS</CardTitle></CardHeader>
                            </Card>
                        </Link>
                        <Link href="/dashboard?portal=merchant">
                            <Card className="hover:bg-muted">
                                <CardHeader><CardTitle>Merchant Dashboard</CardTitle></CardHeader>
                            </Card>
                        </Link>
                    </div>
                </div>
            );
    }
}

export default function DashboardPage() {
    const { loading } = useAuth();
    const [isMounted, setIsMounted] = useState(false);
    
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (loading || !isMounted) {
        return (
            <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
                <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                </div>
                 <p>Loading...</p>
            </div>
        );
    }
  
    return (
        <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
            <React.Suspense fallback={<p>Loading dashboard...</p>}>
                <DashboardContent />
            </React.Suspense>
        </div>
    );
}
    

    



    

