
'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, BarChart2, DollarSign, Shirt, Edit } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

// Mock data - in a real app, this would be fetched from a database
const pleTeams = [
    { id: 1, name: 'Mbabane Highlanders', city: 'Mbabane', members: 1250, status: 'Active', logo: '/mbabane-highlanders-logo.png' },
    { id: 2, name: 'Mbabane Swallows', city: 'Mbabane', members: 1180, status: 'Active', logo: '/mbabane-swallows-logo.png' },
    { id: 3, name: 'Manzini Wanderers', city: 'Manzini', members: 980, status: 'Active', logo: '/manzini-wanderers-logo.png' },
    { id: 4, name: 'Green Mamba', city: 'Simunye', members: 850, status: 'Active', logo: '/green-mamba-logo.png' },
    { id: 5, name: 'Royal Leopard', city: 'Simunye', members: 920, status: 'Active', logo: '/royal-leopard-logo.png' },
    { id: 6, name: 'Young Buffaloes', city: 'Mbabane', members: 760, status: 'Active', logo: '/young-buffaloes-logo.png' },
    { id: 7, name: 'Moneni Pirates', city: 'Manzini', members: 650, status: 'Active', logo: '/moneni-pirates-logo.png' },
    { id: 8, name: 'Nsingizini Hotspurs', city: 'Nsingizini', members: 550, status: 'Active', logo: '/nsingizini-hotspurs-logo.png' },
    { id: 9, name: 'Manzini Sea Birds', city: 'Manzini', members: 480, status: 'Active', logo: '/manzini-sea-birds-logo.png' },
    { id: 10, name: 'Tambuti FC', city: 'Big Bend', members: 450, status: 'Active', logo: '/tambuti-fc-logo.png' },
    { id: 11, name: 'Denver Sundowns', city: 'Manzini', members: 430, status: 'Active', logo: '/denver-sundowns-logo.png' },
    { id: 12, name: 'Madlenya FC', city: 'Siphofaneni', members: 390, status: 'Active', logo: '/madlenya-fc-logo.png' },
    { id: 13, name: 'Illovo FC', city: 'Big Bend', members: 350, status: 'Inactive', logo: '/illovo-fc-logo.png' },
    { id: 14, name: 'Ezulwini United', city: 'Ezulwini', members: 410, status: 'Active', logo: '/ezulwini-united-logo.png' },
    { id: 15, name: 'Rangers FC', city: 'Shiselweni', members: 320, status: 'Active', logo: '/rangers-fc-logo.png' },
    { id: 16, name: 'Lozitha Spurs FC', city: 'Lozitha', members: 300, status: 'Active', logo: '/lozitha-spurs-fc-logo.png' },
];

const teamPlayers = [
    { id: 1, name: 'Sipho Dlamini', position: 'Goalkeeper', number: 1, goals: 0 },
    { id: 2, name: 'Bongani Mkhwanazi', position: 'Defender', number: 4, goals: 1 },
    { id: 3, name: 'Thabo Shongwe', position: 'Midfielder', number: 8, goals: 5 },
    { id: 4, name: 'Linda Vilakati', position: 'Forward', number: 9, goals: 12 },
    { id: 5, name: 'Menzi Gamedze', position: 'Midfielder', number: 10, goals: 8 },
]

export default function TeamDetailPage() {
  const params = useParams();
  const teamId = params.id ? parseInt(params.id as string, 10) : null;
  const team = pleTeams.find(t => t.id === teamId);

  if (!team) {
    return (
      <div className="p-8">
        <Link href="/dashboard" className="inline-flex items-center text-sm mb-4">
            <ArrowLeft className="mr-2" /> Back to Dashboard
        </Link>
        <Card>
            <CardHeader>
                <CardTitle>Team Not Found</CardTitle>
            </CardHeader>
            <CardContent>
                <p>The team you are looking for does not exist.</p>
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard?tab=teams"><ArrowLeft /></Link>
            </Button>
            <h2 className="text-3xl font-bold tracking-tight">{team.name}</h2>
        </div>
        <Button><Edit className="mr-2 h-4 w-4" /> Edit Team</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{team.members.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+50 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Merchandise Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R 145,231.89</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jerseys Sold</CardTitle>
            <Shirt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+234</div>
            <p className="text-xs text-muted-foreground">+30 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Performance</CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">W-L-D: 15-5-2</div>
            <p className="text-xs text-muted-foreground">Currently 2nd in league</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Player Roster</CardTitle>
                    <CardDescription>Official team squad for the current season.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead className="text-right">Goals</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                          {teamPlayers.map(player => (
                            <TableRow key={player.id}>
                                <TableCell>{player.number}</TableCell>
                                <TableCell>{player.name}</TableCell>
                                <TableCell>{player.position}</TableCell>
                                <TableCell className="text-right">{player.goals}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                 <CardHeader>
                    <CardTitle>Team Profile</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="flex flex-col items-center gap-4">
                        <div className="relative h-32 w-32">
                           <Image src={team.logo || `https://placehold.co/128x128.png?text=${team.name.charAt(0)}`} alt={`${team.name} logo`} layout="fill" objectFit="contain" />
                        </div>
                        <h3 className="text-xl font-bold">{team.name}</h3>
                        <p className="text-muted-foreground">{team.city}</p>
                        <Badge variant={team.status === 'Active' ? 'default' : 'destructive'}>{team.status}</Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

