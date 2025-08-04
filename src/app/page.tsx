
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Ticket,
  Users,
  Newspaper,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { useLocalization } from '@/hooks/use-localization';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';


const patronSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().optional(),
});

type PatronFormValues = z.infer<typeof patronSchema>;

const PatronForm = ({setOpen}: {setOpen: (open: boolean) => void}) => {
  const { toast } = useToast();
  const form = useForm<PatronFormValues>({
    resolver: zodResolver(patronSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = (data: PatronFormValues) => {
    console.log("Patron Registration:", data);
    toast({
      title: "Thank you for your support!",
      description: "Your patron registration has been received.",
    });
    form.reset();
    setOpen(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="fullName"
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
                <Input placeholder="m@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="+268 1234 5678" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell us why you want to be a patron..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button type="submit">Register as Patron</Button>
        </DialogFooter>
      </form>
    </Form>
  )
}


export default function Home() {
  const { t } = useLocalization();
  const [isPatronDialogOpen, setPatronDialogOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-primary-foreground bg-gray-900">
          <Image
            src="/heroimage.jpg"
            alt="Mbabane Highlanders team"
            data-ai-hint="team photo"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            className="absolute inset-0 z-0 opacity-30"
          />
          <div className="relative z-10 text-center p-4">
            <Icons.logo className="h-40 w-40 mx-auto mb-4" />
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-primary">
              Mbabane Highlanders AM Football Club
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white">
              {t('heroSlogan')}
            </p>
            <Link href="/news">
              <Button size="lg" className="mt-8">
                Read More <Newspaper className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Registrations Section */}
           <section className="py-12 md:py-20">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-10 text-white">
              {t('registrations')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Dialog open={isPatronDialogOpen} onOpenChange={setPatronDialogOpen}>
                  <DialogTrigger asChild>
                     <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer">
                        <Shield className="h-16 w-16 text-primary mb-4" />
                        <h3 className="font-headline text-2xl text-primary mb-4">Patrons</h3>
                        <p className="text-white/80 flex-grow">Become a patron of the club and enjoy exclusive benefits and recognition for your support.</p>
                        <Button className="w-full mt-6" variant="outline">
                          Become a Patron
                        </Button>
                      </div>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Become a Patron</DialogTitle>
                      <DialogDescription>
                        Fill out the form below to register your interest in becoming a patron.
                      </DialogDescription>
                    </DialogHeader>
                    <PatronForm setOpen={setPatronDialogOpen} />
                  </DialogContent>
                </Dialog>
                <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center">
                  <Users className="h-16 w-16 text-primary mb-4" />
                  <h3 className="font-headline text-2xl text-primary mb-4">Supporters &amp; Fans</h3>
                  <p className="text-white/80 flex-grow">Join the official Highlanders family. Register as a supporter to get exclusive updates, connect with other fans, and show your pride.</p>
                  <Link href="/fan-zone" className='w-full'>
                    <Button className="w-full mt-6" variant="outline">
                      Register Now
                    </Button>
                  </Link>
                </div>
                 <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-6 flex flex-col items-center text-center">
                   <Newspaper className="h-16 w-16 text-primary mb-4" />
                  <h3 className="font-headline text-2xl text-primary mb-4">Latest News &amp; Newsletters</h3>
                   <p className="text-white/80 flex-grow">Stay informed with the latest club news, match reports, and transfer updates. Sign up for our newsletter to get it all delivered to your inbox.</p>
                  <Link href="/news" className='w-full'>
                    <Button className="w-full mt-6" variant="outline">
                        Read More
                    </Button>
                  </Link>
                </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
