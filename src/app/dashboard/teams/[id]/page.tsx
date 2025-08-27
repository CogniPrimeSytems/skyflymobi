
'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, BarChart2, DollarSign, Shirt, Edit, Landmark, BookUser } from 'lucide-react';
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
import { allTeams, allPlayers } from '@/lib/placeholder-data';


export default function TeamDetailPage() {
  const params = useParams();
  const teamId = params.id ? parseInt(params.id as string, 10) : null;
  const team = allTeams.find(t => t.id === teamId);
  const teamPlayers = allPlayers[teamId || 1] || [];


  if (!team) {
    return (
      <div className="p-8">
        <Link href="/dashboard?tab=teams" className="inline-flex items-center text-sm mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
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
    <div className="flex-1 space-y-6 p-4 sm:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard?tab=teams"><ArrowLeft className="h-4 w-4" /></Link>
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
            <div className="text-2xl font-bold">{team.performance}</div>
            <p className="text-xs text-muted-foreground">Currently {team.rank} in league</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center"><BookUser className="mr-2 h-5 w-5"/>Player Roster</CardTitle>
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
                                <TableCell className="font-mono">{player.number}</TableCell>
                                <TableCell className="font-medium">{player.name}</TableCell>
                                <TableCell>{player.position}</TableCell>
                                <TableCell className="text-right font-mono">{player.goals}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Team Profile</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4 text-center">
                     <div className="relative h-24 w-24 mb-2">
                        <Image src={team.logo || `https://placehold.co/128x128.png?text=${team.name.charAt(0)}`} alt={`${team.name} logo`} layout="fill" objectFit="contain" />
                     </div>
                    <h3 className="text-xl font-bold">{team.name}</h3>
                    <p className="text-muted-foreground">{team.city}</p>
                    <Badge variant={team.status === 'Active' ? 'default' : 'destructive'}>{team.status}</Badge>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center"><Landmark className="mr-2 h-5 w-5"/>Club History & Mission</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>{team.history}</p>
                    <div>
                        <h4 className="font-semibold text-foreground mb-1">Mission</h4>
                        <p>{team.mission}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

