
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Camera, MessageSquare, Star, ArrowRight, UserPlus } from 'lucide-react';
import { players } from '@/lib/placeholder-data';

const fanRegistrationSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  favoritePlayer: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters long').optional(),
});

type FanRegistrationFormValues = z.infer<typeof fanRegistrationSchema>;

const FanRegistrationForm = () => {
    const { toast } = useToast();
    const form = useForm<FanRegistrationFormValues>({
        resolver: zodResolver(fanRegistrationSchema),
        defaultValues: {
            name: '',
            email: '',
            favoritePlayer: '',
            message: '',
        },
    });

    const onSubmit = (data: FanRegistrationFormValues) => {
        console.log(data);
        toast({
            title: 'Registration Successful!',
            description: `Welcome to the Fan Zone, ${data.name}! We're glad to have you.`,
        });
        form.reset();
    };

    return (
        <Card className="shadow-2xl">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <UserPlus className="h-6 w-6" /> Join the Fan Community
                </CardTitle>
                <CardDescription>Register as a fan to get updates and connect with the club.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email Address</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="m@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="favoritePlayer"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Favorite Player (Optional)</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a player" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {players.map(player => (
                                                <SelectItem key={player.id} value={player.name}>
                                                    {player.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Your Message (Optional)</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Share a message with the team..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" size="lg" className="w-full">
                            Register
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};


export default function FanZonePage() {
  const fanPhotos = [
    { id: 1, src: 'https://placehold.co/600x400.png', alt: 'Fans at a match', hint: 'fans celebrating' },
    { id: 2, src: 'https://placehold.co/600x400.png', alt: 'Fan with a flag', hint: 'soccer fan' },
    { id: 3, src: 'https://placehold.co/600x400.png', alt: 'Tifo display', hint: 'stadium tifo' },
    { id: 4, src: 'https://placehold.co/600x400.png', alt: 'Young fan', hint: 'child soccer' },
  ];

  return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">Fan Zone</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              This is your space! Connect with fellow supporters, share your moments, and get exclusive content.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
                <FanRegistrationForm />
            </div>
            <div className="space-y-12">
                <Card className="bg-primary text-primary-foreground shadow-2xl">
                    <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-headline font-bold flex items-center gap-2">
                        <Star className="h-8 w-8" />
                        Become a Member
                        </h2>
                        <CardDescription className="text-primary-foreground/80 mt-2">
                        Unlock exclusive content, get early access to tickets, and receive discounts on merchandise.
                        </CardDescription>
                    </div>
                     <Link href="/membership">
                        <Button variant="secondary" size="lg" className="flex-shrink-0">
                            Join Now <ArrowRight className="ml-2" />
                        </Button>
                    </Link>
                    </CardContent>
                </Card>

                <div>
                    <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
                        <Camera className="h-8 w-8 text-primary" />
                        Fan Gallery
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        {fanPhotos.map(photo => (
                        <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden group">
                            <Image
                            src={photo.src}
                            alt={photo.alt}
                            data-ai-hint={photo.hint}
                            layout="fill"
                            objectFit="cover"
                            className="group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-sm font-bold">View Photo</span>
                            </div>
                        </div>
                        ))}
                    </div>
                    <Button className="w-full mt-4">Submit Your Photo</Button>
                </div>
            </div>

          </div>
          <div className="mt-20">
                <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
                    <MessageSquare className="h-8 w-8 text-primary" />
                    Fan Forums
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['Match Day Talk', 'Transfer Rumors', 'Player of the Season Debate', 'Classic Matches'].map((forum) => (
                    <Card key={forum} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <h3 className="font-headline font-semibold">{forum}</h3>
                            <p className="text-sm text-muted-foreground">Join the conversation</p>
                        </div>
                        <Button variant="outline" size="sm">View Forum</Button>
                        </CardContent>
                    </Card>
                    ))}
                </div>
            </div>
      </div>
  );
}
