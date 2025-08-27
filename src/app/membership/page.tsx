
'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, Star, Calendar as CalendarIcon } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';

const membershipSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'A valid phone number is required'),
  dob: z.date({
    required_error: "A date of birth is required.",
  }),
  passportOrId: z.string().min(5, 'Passport or ID number is required'),
  address: z.string().min(5, 'A valid address is required'),
  country: z.string().min(2, 'Country is required'),
  membershipTier: z.enum(['gold', 'silver', 'bronze'], {
    required_error: 'You need to select a membership tier.',
  }),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions.",
  }),
});

type MembershipFormValues = z.infer<typeof membershipSchema>;

export default function MembershipPage() {
  const { toast } = useToast();
  const form = useForm<MembershipFormValues>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      country: '',
      passportOrId: '',
      agreeToTerms: false,
    },
  });

  const onSubmit = (data: MembershipFormValues) => {
    console.log(data);
    toast({
      title: 'Registration Successful!',
      description: `Welcome, ${data.fullName}! You are now a ${data.membershipTier} member.`,
    });
    form.reset();
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Star className="h-10 w-10 text-primary" />
            Join the Skyfly.mobi Ecosystem
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Become an official member to unlock exclusive access to our integrated digital world. Choose the tier that best fits your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
               <Card className="bg-primary text-primary-foreground border-yellow-400 border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Star className="h-6 w-6"/> Gold Tier</CardTitle>
                    <CardDescription className="text-primary-foreground/80">The ultimate fan and power-user experience.</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <p className="text-3xl font-bold mb-4">R2000.00 <span className="text-sm font-normal">/year</span></p>
                     <ul className="space-y-2 text-sm">
                        <li>✔️ Full access to PLE TV with live match streaming.</li>
                        <li>✔️ Exclusive signed digital and physical merchandise.</li>
                        <li>✔️ Priority access to e-ticketing and events.</li>
                        <li>✔️ Enhanced in-app wallet features and rewards.</li>
                        <li>✔️ 15% discount across the e-commerce marketplace.</li>
                     </ul>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle>Silver Tier</CardTitle>
                    <CardDescription>For the dedicated supporter and savvy user.</CardDescription>
                  </Header>
                  <CardContent>
                     <p className="text-2xl font-bold mb-2">R1200.00 <span className="text-sm font-normal">/year</span></p>
                     <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>✔️ Access to match highlights and analysis on PLE TV.</li>
                        <li>✔️ Early access to new merchandise drops.</li>
                        <li>✔️ Standard in-app wallet and e-ticketing.</li>
                        <li>✔️ 10% discount across the e-commerce marketplace.</li>
                     </ul>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle>Bronze Tier</CardTitle>
                    <CardDescription>The essential package to get you started.</CardDescription>
                  </Header>
                  <CardContent>
                    <p className="text-2xl font-bold mb-2">R500.00 <span className="text-sm font-normal">/year</span></p>
                     <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>✔️ Access to basic team and league information.</li>
                        <li>✔️ Standard e-ticketing for matches.</li>
                        <li>✔️ Activate your secure in-app wallet.</li>
                        <li>✔️ 5% discount on select merchandise.</li>
                     </ul>
                  </CardContent>
                </Card>
            </div>
            <div>
              <Card className="shadow-2xl">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Membership Registration</CardTitle>
                  <CardDescription>Fill out the form below to join our digital ecosystem and unlock your benefits.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your full name" {...field} />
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
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Enter your phone number" {...field} />
                            </FormControl>
                             <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="dob"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Date of Birth</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={"outline"}
                                    className={cn(
                                      "w-full pl-3 text-left font-normal",
                                      !field.value && "text-muted-foreground"
                                    )}
                                  >
                                    {field.value ? (
                                      format(field.value, "PPP")
                                    ) : (
                                      <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) =>
                                    date > new Date() || date < new Date("1900-01-01")
                                  }
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="passportOrId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Passport or ID Number</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your Passport or ID" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Address</FormLabel>
                            <FormControl>
                              <Input placeholder="123 Main Street, Mbabane" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                          control={form.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Country</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select your country" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Eswatini">Eswatini</SelectItem>
                                  <SelectItem value="South Africa">South Africa</SelectItem>
                                  <SelectItem value="Mozambique">Mozambique</SelectItem>
                                  <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <FormField
                          control={form.control}
                          name="membershipTier"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>Select Membership Tier</FormLabel>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="flex flex-col space-y-1"
                                >
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="gold" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      Gold Tier (R2000.00/year)
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="silver" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      Silver Tier (R1200.00/year)
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <RadioGroupItem value="bronze" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      Bronze Tier (R500.00/year)
                                    </FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      
                      <FormField
                        control={form.control}
                        name="agreeToTerms"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                I agree to the <Link href="/privacy-policy" className="text-primary hover:underline">terms and conditions</Link>.
                              </FormLabel>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />


                      <Button type="submit" className="w-full" size="lg">
                        Proceed to Payment <ArrowRight className="ml-2"/>
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
