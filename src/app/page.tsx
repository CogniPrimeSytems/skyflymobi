

'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Ticket,
  Users,
  Newspaper,
  Shield,
  Calendar as CalendarIcon,
  CreditCard,
  Banknote,
  Landmark,
  Smartphone,
  Phone,
  CheckIcon,
  ChevronsUpDown,
  Share2,
  HelpCircle,
  Send,
  X,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { useLocalization } from '@/hooks/use-localization';
import { useState, useEffect, useRef } from 'react';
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
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { countries } from '@/lib/countries';
import { useAuth } from '@/hooks/use-auth';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { saveRegistrationData, RegistrationData } from '@/services/registration';
import * as htmlToImage from 'html-to-image';


const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
const months = [
  { value: "01", label: "January" }, { value: "02", label: "February" }, { value: "03", label: "March" },
  { value: "04", label: "April" }, { value: "05", label: "May" }, { value: "06", label: "June" },
  { value: "07", label: "July" }, { value: "08", label: "August" }, { value: "09", label: "September" },
  { value: "10", label: "October" }, { value: "11", label: "November" }, { value: "12", label: "December" },
];
const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0'));


const patronSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  middleName: z.string().optional(),
  surname: z.string().min(2, "Surname is required"),
  gender: z.string({ required_error: "Gender is required" }),
  occupation: z.string().min(2, "Occupation is required"),
  idType: z.enum(['id', 'passport'], { required_error: 'Please select an ID type' }),
  idNumber: z.string().min(5, "A valid ID or Passport number is required"),
  country: z.string().optional(),
  dob_year: z.string({ required_error: "Year is required" }),
  dob_month: z.string({ required_error: "Month is required" }),
  dob_day: z.string({ required_error: "Day is required" }),
  region: z.string({ required_error: "Please select your region" }),
  message: z.string().optional(),
  communicationMethods: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one communication method.",
  }),
  whatsappNumber: z.string().optional(),
  email: z.string().optional(),
  smsNumber: z.string().optional(),
  callNumber: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  confirmCreation: z.boolean().refine((val) => val === true, {
    message: "You must confirm to proceed with the registration.",
  }),
}).transform(data => ({
  ...data,
  dob: new Date(`${data.dob_year}-${data.dob_month}-${data.dob_day}`),
})).refine(data => {
    if (data.communicationMethods.includes('email')) return z.string().email().safeParse(data.email).success;
    return true;
}, {
    message: "A valid email is required.",
    path: ['email'],
}).refine(data => {
    if (data.communicationMethods.includes('whatsapp')) return !!data.whatsappNumber && data.whatsappNumber.length > 5;
    return true;
}, {
    message: "A valid WhatsApp number is required.",
    path: ['whatsappNumber'],
}).refine(data => {
    if (data.communicationMethods.includes('sms')) return !!data.smsNumber && data.smsNumber.length > 5;
    return true;
}, {
    message: "A valid SMS number is required.",
    path: ['smsNumber'],
}).refine(data => {
    if (data.communicationMethods.includes('calls')) return !!data.callNumber && data.callNumber.length > 5;
    return true;
}, {
    message: "A valid number for calls is required.",
    path: ['callNumber'],
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
}).refine(data => {
    if (data.idType === 'passport') return !!data.country;
    return true;
}, {
    message: "Country is required when using a passport.",
    path: ['country'],
});

type PatronFormValues = z.infer<typeof patronSchema>;

const communicationOptions = [
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'email', label: 'Email' },
    { id: 'sms', label: 'SMS' },
    { id: 'calls', label: 'Calls' },
]

const PatronForm = ({setOpen, setPackageOpen}: {setOpen: (open: boolean) => void, setPackageOpen: (open: boolean) => void}) => {
  const { toast } = useToast();
  const { signUpWithEmail } = useAuth();
  const [isCountryPopoverOpen, setCountryPopoverOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<PatronFormValues>({
    resolver: zodResolver(patronSchema),
    defaultValues: {
      firstName: '',
      middleName: '',
      surname: '',
      country: '',
      idNumber: '',
      occupation: '',
      message: '',
      communicationMethods: [],
      whatsappNumber: '',
      email: '',
      smsNumber: '',
      callNumber: '',
      password: '',
      confirmPassword: '',
      confirmCreation: false,
    },
  });

  const watchedIdType = form.watch('idType');
  const watchedCommunicationMethods = form.watch('communicationMethods');

  useEffect(() => {
    if (watchedIdType === 'id') {
      form.setValue('country', 'SZ');
    } else {
      form.setValue('country', '');
    }
  }, [watchedIdType, form]);


  const onSubmit = async (data: PatronFormValues) => {
    const fullName = `${data.firstName} ${data.surname}`.trim();
    const email = data.email || `${data.firstName}.${data.surname}@example.com`.toLowerCase().replace(/\s+/g, ''); // Fallback email
    
    try {
        const { user: userCredential } = await signUpWithEmail(email, data.password, fullName);
        
        await saveRegistrationData({
            ...data,
            country: data.country || 'SZ',
            uid: userCredential.uid,
        } as unknown as RegistrationData);
        
        if (data.whatsappNumber) {
            localStorage.setItem('whatsappNumber', data.whatsappNumber);
        }
        
        toast({
          title: "Registration Step 1 Complete!",
          description: "Please select a patron package to continue.",
        });
        form.reset();
        setOpen(false);
        setPackageOpen(true);
    } catch(error: any) {
        if (error.code === 'auth/email-already-in-use') {
             toast({
                variant: "destructive",
                title: "Registration Failed",
                description: "This email address is already in use. Please use a different email or log in.",
            });
        } else {
            toast({
                variant: "destructive",
                title: "Registration Failed",
                description: error.message || "An unexpected error occurred.",
            });
        }
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="middleName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Middle Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Fitzgerald" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <FormField
          control={form.control}
          name="surname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Surname</FormLabel>
              <FormControl>
                <Input placeholder="Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>Gender</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                      <SelectTrigger>
                          <SelectValue placeholder="Select your gender" />
                      </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                      </SelectContent>
                  </Select>
                  <FormMessage />
                  </FormItem>
              )}
          />
           <FormField
              control={form.control}
              name="occupation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Occupation</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Teacher, Engineer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <FormField
            control={form.control}
            name="idType"
            render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>ID Type</FormLabel>
                  <FormDescription>
                    Please select ID if you are a Swazi national, or Passport if you are a non-Swazi patron.
                  </FormDescription>
                  <FormControl>
                      <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4"
                      >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                          <RadioGroupItem value="id" />
                          </FormControl>
                          <FormLabel className="font-normal">ID</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                          <RadioGroupItem value="passport" />
                          </FormControl>
                          <FormLabel className="font-normal">Passport</FormLabel>
                      </FormItem>
                      </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
            )}
        />
        {watchedIdType === 'passport' && (
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Country</FormLabel>
                <Popover open={isCountryPopoverOpen} onOpenChange={setCountryPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "w-full justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? countries.find(
                              (country) => country.value === field.value
                            )?.label
                          : "Select a country"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] max-h-[--radix-popover-content-available-height)] p-0">
                    <Command>
                      <CommandInput placeholder="Search country..." />
                      <CommandList>
                        <CommandEmpty>No country found.</CommandEmpty>
                        <CommandGroup>
                          {countries.map((country) => (
                            <CommandItem
                              value={country.label}
                              key={country.value}
                              onSelect={() => {
                                form.setValue("country", country.value)
                                setCountryPopoverOpen(false)
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  country.value === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {country.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="idNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ID / Passport Number</FormLabel>
              <FormControl>
                <Input placeholder="Enter your ID or Passport Number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormItem>
          <FormLabel>Date of Birth</FormLabel>
          <div className="grid grid-cols-3 gap-2">
            <FormField
              control={form.control}
              name="dob_day"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Day" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {days.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob_month"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {months.map(month => <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob_year"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {years.map(year => <SelectItem key={year} value={year.toString()}>{year}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
          </div>
          <FormMessage>{form.formState.errors.dob_day?.message || form.formState.errors.dob_month?.message || form.formState.errors.dob_year?.message || form.formState.errors.dob?.message}</FormMessage>
        </FormItem>
        <FormField
            control={form.control}
            name="region"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Region</FormLabel>
                 <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your region" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="hhohho">Hhohho</SelectItem>
                        <SelectItem value="manzini">Manzini</SelectItem>
                        <SelectItem value="lubombo">Lubombo</SelectItem>
                        <SelectItem value="shiselweni">Shiselweni</SelectItem>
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
              <FormLabel>Message (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell us why you want to be a patron..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="communicationMethods"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel>Preferred Communication Methods</FormLabel>
                <FormDescription>
                  Select all the ways you'd like us to communicate with you.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {communicationOptions.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="communicationMethods"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item.id}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                const currentValue = field.value || [];
                                return checked
                                  ? field.onChange([...currentValue, item.id])
                                  : field.onChange(
                                      currentValue?.filter(
                                        (value) => value !== item.id
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {item.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {watchedCommunicationMethods?.includes('whatsapp') && (
            <FormField
              control={form.control}
              name="whatsappNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your WhatsApp number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('email') && (
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter your email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('sms') && (
            <FormField
              control={form.control}
              name="smsNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SMS Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter number for SMS" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('calls') && (
            <FormField
              control={form.control}
              name="callNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter number for calls" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input type={showPassword ? 'text' : 'password'} placeholder="Create a password" {...field} />
                  <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input type={showPassword ? 'text' : 'password'} placeholder="Confirm your password" {...field} />
                   <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />


        <FormField
            control={form.control}
            name="confirmCreation"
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
                        I confirm that the information provided is correct and wish to proceed.
                    </FormLabel>
                    <FormMessage />
                </div>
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

const supporterSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  middleName: z.string().optional(),
  surname: z.string().min(2, "Surname is required"),
  gender: z.string({ required_error: "Gender is required" }),
  occupation: z.string().min(2, "Occupation is required"),
  idType: z.enum(['id', 'passport'], { required_error: 'Please select an ID type' }),
  idNumber: z.string().min(5, "A valid ID or Passport number is required"),
  country: z.string().optional(),
  dob_year: z.string({ required_error: "Year is required" }),
  dob_month: z.string({ required_error: "Month is required" }),
  dob_day: z.string({ required_error: "Day is required" }),
  region: z.string({ required_error: "Please select your region" }),
  message: z.string().optional(),
  communicationMethods: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one communication method.",
  }),
  whatsappNumber: z.string().optional(),
  email: z.string().optional(),
  smsNumber: z.string().optional(),
  callNumber: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  confirmCreation: z.boolean().refine((val) => val === true, {
    message: "You must confirm to proceed with the registration.",
  }),
}).transform(data => ({
  ...data,
  dob: new Date(`${data.dob_year}-${data.dob_month}-${data.dob_day}`),
})).refine(data => {
    if (data.communicationMethods.includes('email')) return z.string().email().safeParse(data.email).success;
    return true;
}, {
    message: "A valid email is required.",
    path: ['email'],
}).refine(data => {
    if (data.communicationMethods.includes('whatsapp')) return !!data.whatsappNumber && data.whatsappNumber.length > 5;
    return true;
}, {
    message: "A valid WhatsApp number is required.",
    path: ['whatsappNumber'],
}).refine(data => {
    if (data.communicationMethods.includes('sms')) return !!data.smsNumber && data.smsNumber.length > 5;
    return true;
}, {
    message: "A valid SMS number is required.",
    path: ['smsNumber'],
}).refine(data => {
    if (data.communicationMethods.includes('calls')) return !!data.callNumber && data.callNumber.length > 5;
    return true;
}, {
    message: "A valid number for calls is required.",
    path: ['callNumber'],
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
}).refine(data => {
    if (data.idType === 'passport') return !!data.country;
    return true;
}, {
    message: "Country is required when using a passport.",
    path: ['country'],
});


type SupporterFormValues = z.infer<typeof supporterSchema>;


const SupporterForm = ({setOpen, setPackageOpen}: {setOpen: (open: boolean) => void, setPackageOpen: (open: boolean) => void}) => {
  const { toast } = useToast();
  const { signUpWithEmail } = useAuth();
  const [isCountryPopoverOpen, setCountryPopoverOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const form = useForm<SupporterFormValues>({
    resolver: zodResolver(supporterSchema),
    defaultValues: {
      firstName: '',
      middleName: '',
      surname: '',
      idNumber: '',
      country: '',
      occupation: '',
      message: '',
      communicationMethods: [],
      whatsappNumber: '',
      email: '',
      smsNumber: '',
      callNumber: '',
      password: '',
      confirmPassword: '',
      confirmCreation: false,
    },
  });

  const watchedIdType = form.watch('idType');
  const watchedCommunicationMethods = form.watch('communicationMethods');

  useEffect(() => {
    if (watchedIdType === 'id') {
      form.setValue('country', 'SZ');
    } else {
      form.setValue('country', '');
    }
  }, [watchedIdType, form]);


  const onSubmit = async (data: SupporterFormValues) => {
    const fullName = `${data.firstName} ${data.surname}`.trim();
    const email = data.email || `${data.firstName}.${data.surname}@example.com`.toLowerCase().replace(/\s+/g, ''); // Fallback email
    
    try {
        const { user: userCredential } = await signUpWithEmail(email, data.password, fullName);
        
        await saveRegistrationData({
            ...data,
            country: data.country || 'SZ',
            uid: userCredential.uid,
        } as unknown as RegistrationData);

        if (data.whatsappNumber) {
            localStorage.setItem('whatsappNumber', data.whatsappNumber);
        }

        toast({
          title: "Registration Step 1 Complete!",
          description: "Please select a supporter package to continue.",
        });
        form.reset();
        setOpen(false);
        setPackageOpen(true);
    } catch(error: any) {
        if (error.code === 'auth/email-already-in-use') {
             toast({
                variant: "destructive",
                title: "Registration Failed",
                description: "This email address is already in use. Please use a different email or log in.",
            });
        } else {
            toast({
                variant: "destructive",
                title: "Registration Failed",
                description: error.message || "An unexpected error occurred.",
            });
        }
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="middleName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Middle Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Fitzgerald" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <FormField
          control={form.control}
          name="surname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Surname</FormLabel>
              <FormControl>
                <Input placeholder="Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>Gender</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                      <SelectTrigger>
                          <SelectValue placeholder="Select your gender" />
                      </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                      </SelectContent>
                  </Select>
                  <FormMessage />
                  </FormItem>
              )}
          />
           <FormField
              control={form.control}
              name="occupation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Occupation</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Teacher, Engineer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <FormField
            control={form.control}
            name="idType"
            render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>ID Type</FormLabel>
                  <FormDescription>
                    Please select ID if you are a Swazi national, or Passport if you are a non-Swazi supporter.
                  </FormDescription>
                  <FormControl>
                      <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4"
                      >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                          <RadioGroupItem value="id" />
                          </FormControl>
                          <FormLabel className="font-normal">ID</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                          <RadioGroupItem value="passport" />
                          </FormControl>
                          <FormLabel className="font-normal">Passport</FormLabel>
                      </FormItem>
                      </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
            )}
        />
       {watchedIdType === 'passport' && (
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Country</FormLabel>
                <Popover open={isCountryPopoverOpen} onOpenChange={setCountryPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "w-full justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? countries.find(
                              (country) => country.value === field.value
                            )?.label
                          : "Select a country"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] max-h-[--radix-popover-content-available-height)] p-0">
                    <Command>
                      <CommandInput placeholder="Search country..." />
                      <CommandList>
                        <CommandEmpty>No country found.</CommandEmpty>
                        <CommandGroup>
                          {countries.map((country) => (
                            <CommandItem
                              value={country.label}
                              key={country.value}
                              onSelect={() => {
                                form.setValue("country", country.value)
                                setCountryPopoverOpen(false)
                              }}
                            >
                              <CheckIcon
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  country.value === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {country.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="idNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ID / Passport Number</FormLabel>
              <FormControl>
                <Input placeholder="Enter your ID or Passport Number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormItem>
          <FormLabel>Date of Birth</FormLabel>
          <div className="grid grid-cols-3 gap-2">
            <FormField
              control={form.control}
              name="dob_day"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Day" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {days.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob_month"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Month" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {months.map(month => <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob_year"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {years.map(year => <SelectItem key={year} value={year.toString()}>{year}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
          </div>
          <FormMessage>{form.formState.errors.dob_day?.message || form.formState.errors.dob_month?.message || form.formState.errors.dob_year?.message || form.formState.errors.dob?.message}</FormMessage>
        </FormItem>
        <FormField
            control={form.control}
            name="region"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Region</FormLabel>
                 <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your region" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="hhohho">Hhohho</SelectItem>
                        <SelectItem value="manzini">Manzini</SelectItem>
                        <SelectItem value="lubombo">Lubombo</SelectItem>
                        <SelectItem value="shiselweni">Shiselweni</SelectItem>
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
              <FormLabel>Message (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Share a message with the club..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="communicationMethods"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel>Preferred Communication Methods</FormLabel>
                <FormDescription>
                  Select all the ways you'd like us to communicate with you.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {communicationOptions.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="communicationMethods"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item.id}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                const currentValue = field.value || [];
                                return checked
                                  ? field.onChange([...currentValue, item.id])
                                  : field.onChange(
                                      currentValue?.filter(
                                        (value) => value !== item.id
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {item.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {watchedCommunicationMethods?.includes('whatsapp') && (
            <FormField
              control={form.control}
              name="whatsappNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your WhatsApp number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('email') && (
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter your email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('sms') && (
            <FormField
              control={form.control}
              name="smsNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SMS Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter number for SMS" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        {watchedCommunicationMethods?.includes('calls') && (
            <FormField
              control={form.control}
              name="callNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter number for calls" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input type={showPassword ? 'text' : 'password'} placeholder="Create a password" {...field} />
                  <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input type={showPassword ? 'text' : 'password'} placeholder="Confirm your password" {...field} />
                  <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
            control={form.control}
            name="confirmCreation"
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
                        I confirm that the information provided is correct and wish to proceed.
                    </FormLabel>
                    <FormMessage />
                </div>
                </FormItem>
            )}
        />
        <DialogFooter>
          <Button type="submit">Register as Supporter</Button>
        </DialogFooter>
      </form>
    </Form>
  )
}

const packageSchema = z.object({
  package: z.enum(['monthly'], { required_error: 'Please select a package.' }),
});

type PackageFormValues = z.infer<typeof packageSchema>;

const PackageForm = ({setOpen, userType, setPaymentOpen, onBack}: {setOpen: (open: boolean) => void, userType: 'Patron' | 'Supporter', setPaymentOpen: (open: boolean) => void, onBack: () => void}) => {
  const { toast } = useToast();
  const form = useForm<PackageFormValues>({
    resolver: zodResolver(packageSchema),
    defaultValues: { package: 'monthly' },
  });

  const onSubmit = (data: PackageFormValues) => {
    console.log(`${userType} Package Selection:`, data);
    toast({
      title: "Package Selected!",
      description: `You have selected the monthly package. Please choose a payment method.`,
    });
    form.reset();
    setOpen(false);
    setPaymentOpen(true);
  };

  return (
    <Form {...form}>
       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
            control={form.control}
            name="package"
            render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Select a {userType} Subscription Package</FormLabel>
                  <FormControl>
                      <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="grid grid-cols-1 gap-4"
                      >
                      <FormItem>
                          <RadioGroupItem value="monthly" id="monthly" className="sr-only" />
                          <Label htmlFor="monthly" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-accent">
                              <h3 className="font-bold">Monthly</h3>
                              <p className="text-sm">R100/pm</p>
                          </Label>
                      </FormItem>
                      </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
            )}
        />
        
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2" /> Back
          </Button>
          <Button type="submit">Confirm Subscription</Button>
        </DialogFooter>
       </form>
    </Form>
  )
}

const paymentSchema = z.object({
  paymentMethod: z.enum(['bank', 'momo', 'emali', 'instacash'], { required_error: 'Please select a payment method.' }),
  mobileNumber: z.string().optional(),
  cardNumber: z.string().optional(),
  cardHolderName: z.string().optional(),
  cvv: z.string().optional(),
}).refine(data => {
    if ((data.paymentMethod === 'momo' || data.paymentMethod === 'emali' || data.paymentMethod === 'instacash')) {
        return z.string().min(6).safeParse(data.mobileNumber).success;
    }
    return true;
}, {
    message: "A valid mobile number is required.",
    path: ["mobileNumber"],
}).refine(data => {
    if (data.paymentMethod === 'bank') {
        return z.string().min(16, 'Card number must be 16 digits').max(16).safeParse(data.cardNumber).success &&
               z.string().min(2, 'Card holder name is required').safeParse(data.cardHolderName).success &&
               z.string().min(3, 'CVV must be 3 digits').max(3).safeParse(data.cvv).success;
    }
    return true;
}, {
    message: "Please fill in all card details.",
    path: ["cardNumber"], // You can associate the error with one field
});


type PaymentFormValues = z.infer<typeof paymentSchema>;

const PaymentOptionsForm = ({setOpen, onSuccess, onBack}: {setOpen: (open: boolean) => void, onSuccess: () => void, onBack: () => void}) => {
  const { toast } = useToast();
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      mobileNumber: '',
      cardNumber: '',
      cardHolderName: '',
      cvv: '',
    }
  });

  const watchedPaymentMethod = form.watch("paymentMethod");

  const onSubmit = (data: PaymentFormValues) => {
    console.log(`Payment submission:`, data);
    toast({
      title: "Payment Initiated!",
      description: `Please follow the instructions for the ${data.paymentMethod} payment method.`,
    });
    // In a real app, you would initiate payment here
    onSuccess();
    form.reset();
    setOpen(false);
  };

  return (
    <Form {...form}>
       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>Choose a payment method</FormLabel>
                    <FormControl>
                        <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-2 gap-4"
                        >
                            <FormItem>
                                <RadioGroupItem value="bank" id="bank" className="sr-only" />
                                <Label htmlFor="bank" className="flex flex-col items-center justify-center rounded-md border-2 border-muted p-4 hover:bg-accent [&:has([data-state=checked])]:border-primary h-28">
                                    <Image src="/visa.jpg" alt="Visa" data-ai-hint="visa logo" width={80} height={40} objectFit="contain" />
                                </Label>
                            </FormItem>
                            <FormItem>
                                <RadioGroupItem value="momo" id="momo" className="sr-only" />
                                <Label htmlFor="momo" className="flex flex-col items-center justify-center rounded-md border-2 border-muted p-4 hover:bg-accent [&:has([data-state=checked])]:border-primary h-28">
                                    <Image src="/momo.jpg" alt="MTN MoMo" data-ai-hint="momo logo" width={80} height={40} objectFit="contain" />
                                </Label>
                            </FormItem>
                            <FormItem>
                                <RadioGroupItem value="emali" id="emali" className="sr-only" />
                                <Label htmlFor="emali" className="flex flex-col items-center justify-center rounded-md border-2 border-muted p-4 hover:bg-accent [&:has([data-state=checked])]:border-primary h-28">
                                   <Image src="/emali.jpg" alt="E-Mali" data-ai-hint="emali logo" width={80} height={40} objectFit="contain" />
                                </Label>
                            </FormItem>
                            <FormItem>
                                <RadioGroupItem value="instacash" id="instacash" className="sr-only" />
                                <Label htmlFor="instacash" className="flex flex-col items-center justify-center rounded-md border-2 border-muted p-4 hover:bg-accent [&:has([data-state=checked])]:border-primary h-28">
                                    <Image src="/insta.jpg" alt="Instacash" data-ai-hint="instacash logo" width={80} height={40} objectFit="contain" />
                                </Label>
                            </FormItem>
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        
        {watchedPaymentMethod === 'bank' && (
            <Card>
                <CardHeader>
                    <CardTitle>Bank Card Details</CardTitle>
                    <CardDescription>Enter your card details to make a payment.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <FormField
                        control={form.control}
                        name="cardHolderName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Card Holder Name</FormLabel>
                            <FormControl>
                                <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Card Number</FormLabel>
                            <FormControl>
                                <Input placeholder="0000 0000 0000 0000" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="cvv"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>CVV</FormLabel>
                            <FormControl>
                                <Input placeholder="123" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
        )}

        {(watchedPaymentMethod === 'momo' || watchedPaymentMethod === 'emali' || watchedPaymentMethod === 'instacash') && (
            <div>
                 <FormField
                    control={form.control}
                    name="mobileNumber"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <div className="flex items-center">
                            <span className="p-2 bg-muted rounded-l-md border border-r-0">+268</span>
                            <FormControl>
                                <Input type="tel" placeholder="Enter your mobile number" {...field} className="rounded-l-none"/>
                            </FormControl>
                        </div>
                        <FormDescription>
                            A payment request will be sent to this number.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
            </div>
        )}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2" /> Back
          </Button>
          <Button type="submit" disabled={!watchedPaymentMethod}>
            Proceed
          </Button>
        </DialogFooter>
       </form>
    </Form>
  )
}

const SupporterCardDialog = ({open, setOpen}: {open: boolean, setOpen: (open: boolean) => void}) => {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isFlipped, setIsFlipped] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const [whatsappNumber, setWhatsappNumber] = useState('');

    useEffect(() => {
        if(open) {
            const num = localStorage.getItem('whatsappNumber');
            if (num) setWhatsappNumber(num);
        }
    }, [open]);

    const handleShare = async () => {
        if (!cardRef.current) {
            toast({
                variant: 'destructive',
                title: 'Error generating card',
                description: 'Could not find the card element to share.',
            });
            return;
        }

        try {
            const dataUrl = await htmlToImage.toPng(cardRef.current, {
                filter: (node) => (node.tagName !== 'LINK' || !(node as HTMLLinkElement).href.includes('fonts.googleapis.com'))
            });
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], "highlanders-card.png", { type: "image/png" });
            
            if (navigator.share && await navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: 'My Highlanders Supporter Card',
                    text: 'Check out my new Mbabane Highlanders digital membership card!',
                });
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Sharing Not Supported',
                    description: 'Your browser does not support sharing files directly.',
                });
            }
        } catch (error) {
            console.error('Oops, something went wrong!', error);
             toast({
                variant: 'destructive',
                title: 'Error Sharing Card',
                description: 'Could not share the card image.',
            });
        }
    };
    
    const handleSendToWhatsApp = async () => {
        if (!cardRef.current) {
            toast({
                variant: 'destructive',
                title: 'Error generating card',
                description: 'Could not find the card element to share.',
            });
            return;
        }

        try {
            const dataUrl = await htmlToImage.toPng(cardRef.current, {
                filter: (node) => (node.tagName !== 'LINK' || !(node as HTMLLinkElement).href.includes('fonts.googleapis.com'))
            });
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], "highlanders-card.png", { type: "image/png" });

            const welcomeMessage = "Welcome to Mbabane Highlanders! Here is your new digital card. You can view it anytime in your dashboard.";
            const dashboardUrl = window.location.origin + '/dashboard';
            const shareData = {
                files: [file],
                title: 'My Highlanders Supporter Card',
                text: `${welcomeMessage}\n\n${dashboardUrl}`,
            };
            
            if (navigator.share && await navigator.canShare(shareData)) {
                await navigator.share(shareData);
            } else {
                // Fallback for when files can't be shared but text can
                const encodedMessage = encodeURIComponent(`${welcomeMessage}\n\n${dashboardUrl}`);
                const whatsappUrl = `https://wa.me/${whatsappNumber.startsWith('+') ? '' : '+268'}${whatsappNumber}?text=${encodedMessage}`;
                window.open(whatsappUrl, '_blank');
            }
        } catch (error) {
             console.error('Oops, something went wrong!', error);
             toast({
                variant: 'destructive',
                title: 'Error Sharing Card',
                description: 'Could not share the card image.',
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md w-full bg-transparent border-none shadow-none p-0">
                <div className="bg-card rounded-lg p-4 relative">
                    <DialogClose asChild>
                       <Button variant="ghost" size="icon" className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-10">
                           <X className="h-4 w-4" />
                           <span className="sr-only">Close</span>
                       </Button>
                    </DialogClose>
                    <DialogHeader>
                        <DialogTitle className="text-center mb-2">Registration Complete!</DialogTitle>
                        <DialogDescription className="text-center">Here is your digital supporter card. Click to flip.</DialogDescription>
                    </DialogHeader>
                     <div className="my-4">
                        <div ref={cardRef}>
                            <div className="aspect-[85.6/53.98] w-full [perspective:1000px] cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                                <div 
                                    className={cn("relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d]", isFlipped && "[transform:rotateY(180deg)]")}
                                >
                                    <div className="absolute inset-0">
                                        <Image src="/1.png" alt="Supporter Card Front" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                                        <div className="absolute bottom-4 right-4 text-primary text-right">
                                                <p className="font-bold text-lg">{(user?.displayName || 'CARD HOLDER').toUpperCase()}</p>
                                            </div>
                                    </div>
                                    <div className="absolute inset-0 h-full w-full rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                       <Image src="/2.png" alt="Supporter Card Back" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                     <div className="text-center mt-4 flex flex-col sm:flex-row justify-center gap-4">
                        <Button onClick={handleShare}>
                            <Share2 className="mr-2 h-4 w-4" /> Share Card
                        </Button>
                        {whatsappNumber && (
                           <Button onClick={handleSendToWhatsApp}>
                                <Send className="mr-2 h-4 w-4" /> Send to WhatsApp
                           </Button>
                        )}
                        <Button onClick={() => setOpen(false)} variant="secondary">Close</Button>
                    </div>
                    <p className="text-center text-sm text-muted-foreground mt-2">Click card to flip</p>
                </div>
            </DialogContent>
        </Dialog>
    )
}

const PatronCardDialog = ({open, setOpen}: {open: boolean, setOpen: (open: boolean) => void}) => {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isFlipped, setIsFlipped] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const [whatsappNumber, setWhatsappNumber] = useState('');

    useEffect(() => {
        if(open) {
            const num = localStorage.getItem('whatsappNumber');
            if (num) setWhatsappNumber(num);
        }
    }, [open]);

    const handleShare = async () => {
        if (!cardRef.current) {
            toast({
                variant: 'destructive',
                title: 'Error generating card',
                description: 'Could not find the card element to share.',
            });
            return;
        }

        try {
            const dataUrl = await htmlToImage.toPng(cardRef.current, {
                filter: (node) => (node.tagName !== 'LINK' || !(node as HTMLLinkElement).href.includes('fonts.googleapis.com'))
            });
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], "highlanders-patron-card.png", { type: "image/png" });

            if (navigator.share && await navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: 'My Highlanders Patron Card',
                    text: 'Thank you for your support! Here is my new Mbabane Highlanders digital patron card.',
                });
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Sharing Not Supported',
                    description: 'Your browser does not support sharing files directly.',
                });
            }
        } catch (error) {
            console.error('Oops, something went wrong!', error);
             toast({
                variant: 'destructive',
                title: 'Error Sharing Card',
                description: 'Could not share the card image.',
            });
        }
    };
    
    const handleSendToWhatsApp = async () => {
         if (!cardRef.current) {
            toast({
                variant: 'destructive',
                title: 'Error generating card',
                description: 'Could not find the card element to share.',
            });
            return;
        }
        try {
            const dataUrl = await htmlToImage.toPng(cardRef.current, {
                filter: (node) => (node.tagName !== 'LINK' || !(node as HTMLLinkElement).href.includes('fonts.googleapis.com'))
            });
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], "highlanders-patron-card.png", { type: "image/png" });

            const welcomeMessage = "Welcome to Mbabane Highlanders! Here is your new digital card. You can view it anytime in your dashboard.";
            const dashboardUrl = window.location.origin + '/dashboard';
            const shareData = {
                files: [file],
                title: 'My Highlanders Patron Card',
                text: `${welcomeMessage}\n\n${dashboardUrl}`,
            };
            
            if (navigator.share && await navigator.canShare(shareData)) {
                await navigator.share(shareData);
            } else {
                // Fallback for when files can't be shared but text can
                const encodedMessage = encodeURIComponent(`${welcomeMessage}\n\n${dashboardUrl}`);
                const whatsappUrl = `https://wa.me/${whatsappNumber.startsWith('+') ? '' : '+268'}${whatsappNumber}?text=${encodedMessage}`;
                window.open(whatsappUrl, '_blank');
            }
        } catch (error) {
             console.error('Oops, something went wrong!', error);
             toast({
                variant: 'destructive',
                title: 'Error Sharing Card',
                description: 'Could not share the card image.',
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md w-full bg-transparent border-none shadow-none p-0">
                 <div className="bg-card rounded-lg p-4 relative">
                    <DialogClose asChild>
                        <Button variant="ghost" size="icon" className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-10">
                            <X className="h-4 w-4" />
                            <span className="sr-only">Close</span>
                        </Button>
                    </DialogClose>
                    <DialogHeader>
                        <DialogTitle className="text-center mb-2">Registration Complete!</DialogTitle>
                        <DialogDescription className="text-center">Thank you for your patronage. Here is your digital card.</DialogDescription>
                    </DialogHeader>
                    <div className="my-4">
                        <div ref={cardRef}>
                             <div className="aspect-[85.6/53.98] w-full [perspective:1000px] cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                                <div 
                                    className={cn("relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d]", isFlipped && "[transform:rotateY(180deg)]")}
                                >
                                    <div className="absolute inset-0">
                                        <Image src="/1.png" alt="Patron Card Front" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                                         <div className="absolute bottom-4 right-4 text-primary text-right">
                                                <p className="font-bold text-lg">{(user?.displayName || 'CARD HOLDER').toUpperCase()}</p>
                                            </div>
                                    </div>
                                    <div className="absolute inset-0 h-full w-full rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                       <Image src="/2.png" alt="Patron Card Back" layout="fill" objectFit="contain" className="h-full w-full rounded-xl shadow-xl" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                     <div className="text-center mt-4 flex flex-col sm:flex-row justify-center gap-4">
                        <Button onClick={handleShare}>
                            <Share2 className="mr-2 h-4 w-4" /> Share Card
                        </Button>
                         {whatsappNumber && (
                           <Button onClick={handleSendToWhatsApp}>
                                <Send className="mr-2 h-4 w-4" /> Send to WhatsApp
                           </Button>
                        )}
                        <Button onClick={() => setOpen(false)} variant="secondary">Close</Button>
                     </div>
                     <p className="text-center text-sm text-muted-foreground mt-2">Click card to flip</p>
                </div>
            </DialogContent>
        </Dialog>
    )
}

const MemberTypeDialog = ({open, setOpen, setPatronOpen, setSupporterOpen}: {open: boolean, setOpen: (open: boolean) => void, setPatronOpen: (open: boolean) => void, setSupporterOpen: (open: boolean) => void}) => {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Become a Member</DialogTitle>
                    <DialogDescription>
                        Choose how you would like to support the club.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    <Button
                        variant="outline"
                        className="h-auto p-6 flex flex-col gap-2"
                        onClick={() => {
                            setOpen(false);
                            setPatronOpen(true);
                        }}
                    >
                        <Shield className="h-8 w-8 text-primary" />
                        <span className="font-bold">Register as a Patron</span>
                        <span className="text-xs text-muted-foreground">Exclusive benefits and recognition.</span>
                    </Button>
                     <Button
                        variant="outline"
                        className="h-auto p-6 flex flex-col gap-2"
                        onClick={() => {
                            setOpen(false);
                            setSupporterOpen(true);
                        }}
                    >
                        <Users className="h-8 w-8 text-primary" />
                        <span className="font-bold">Register as a Supporter</span>
                        <span className="text-xs text-muted-foreground">Join the official Highlanders family.</span>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}


const RegistrationTutorial = ({ open, setOpen, onStart }: { open: boolean, setOpen: (open: boolean) => void, onStart: () => void }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const handleNext = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));
  
  const handleStart = () => {
    setOpen(false);
    onStart();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-card">
        <DialogHeader>
          <DialogTitle>Registration Tutorial (Step {step}/{totalSteps})</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {step === 1 && (
            <div className="text-center space-y-4">
              <HelpCircle className="h-12 w-12 mx-auto text-primary" />
              <p>Welcome to the Mbabane Highlanders registration! This short tutorial will guide you through the process.</p>
            </div>
          )}
          {step === 2 && (
            <div className="text-center space-y-4">
              <div className="flex justify-center gap-8">
                <div className="flex flex-col items-center gap-2">
                    <Shield className="h-10 w-10 text-primary"/>
                    <span className="font-bold">Patron</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Users className="h-10 w-10 text-primary"/>
                    <span className="font-bold">Supporter</span>
                </div>
              </div>
              <p>First, you'll choose whether to register as a Patron or a Supporter.</p>
            </div>
          )}
          {step === 3 && (
            <div className="text-center space-y-4">
              <CreditCard className="h-12 w-12 mx-auto text-primary" />
              <p>Next, you will choose a subscription package and complete the payment using one of our secure payment methods.</p>
            </div>
          )}
          {step === 4 && (
             <div className="text-center space-y-4">
               <div className="aspect-[85.6/53.98] w-full max-w-sm mx-auto">
                    <Image src="/1.png" alt="Digital Card" width={342} height={215} className="rounded-xl shadow-xl"/>
               </div>
              <p>Finally, you'll receive your digital membership card, which you can send to your WhatsApp!</p>
            </div>
          )}
        </div>
        <DialogFooter>
          {step > 1 && <Button variant="outline" onClick={handleBack}><ArrowLeft className="mr-2"/> Back</Button>}
          {step < totalSteps && <Button onClick={handleNext}>Next <ArrowRight className="ml-2"/></Button>}
          {step === totalSteps && <Button onClick={handleStart}>Start Registration</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
};


export default function Home() {
  const { t } = useLocalization();
  const [isPatronDialogOpen, setPatronDialogOpen] = useState(false);
  const [isSupporterDialogOpen, setSupporterDialogOpen] = useState(false);
  const [isPatronPackageDialogOpen, setPatronPackageDialogOpen] = useState(false);
  const [isSupporterPackageDialogOpen, setSupporterPackageDialogOpen] = useState(false);
  const [isPatronPaymentDialogOpen, setPatronPaymentDialogOpen] = useState(false);
  const [isSupporterPaymentDialogOpen, setSupporterPaymentDialogOpen] = useState(false);
  const [isSupporterCardDialogOpen, setSupporterCardDialogOpen] = useState(false);
  const [isPatronCardDialogOpen, setPatronCardDialogOpen] = useState(false);
  const [isMemberTypeDialogOpen, setMemberTypeDialogOpen] = useState(false);
  const [isTutorialOpen, setTutorialOpen] = useState(false);


  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[350px] w-full flex items-center justify-center text-primary-foreground bg-gray-900">
          <Image
            src="/heroimage.jpg"
            alt="Mbabane Highlanders team"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            className="absolute inset-0 z-0 opacity-30"
          />
          <div className="relative z-10 text-center p-4">
             <div className="flex flex-col items-center justify-center mb-4">
                <Icons.logo className="h-40 w-40" />
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-primary mt-2">
                  Mbabane Highlanders AM Football Club
                </h1>
            </div>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white">
              {t('heroSlogan')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => setMemberTypeDialogOpen(true)} size="lg">
                    Become a Member <Users className="ml-2" />
                </Button>
                <Button onClick={() => setTutorialOpen(true)} size="lg" variant="secondary">
                    Registration Tutorial <HelpCircle className="ml-2" />
                </Button>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Registrations Section */}
           <section 
              className="py-8 md:py-12 bg-center bg-cover bg-no-repeat rounded-xl my-8" 
              style={{backgroundImage: "url('/backw.jpg')"}}
            >
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-8 text-white">
              {t('registrations')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Dialog open={isPatronDialogOpen} onOpenChange={setPatronDialogOpen}>
                  <DialogTrigger asChild>
                     <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer">
                        <Shield className="h-12 w-12 text-primary mb-3" />
                        <h3 className="font-headline text-xl text-primary mb-2">Patrons</h3>
                        <p className="text-white/80 flex-grow text-sm">Become a patron of the club and enjoy exclusive benefits and recognition for your support.</p>
                        <Button className="w-full mt-4" variant="outline" size="sm">
                          Register as Patron
                        </Button>
                      </div>
                  </DialogTrigger>
                  <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="text-center items-center">
                       <Icons.logo className="h-24 w-24 mb-4" />
                      <DialogTitle>Patron Registration</DialogTitle>
                      <DialogDescription>
                        Fill out the form below to register your interest in becoming a patron.
                      </DialogDescription>
                    </DialogHeader>
                    <PatronForm setOpen={setPatronDialogOpen} setPackageOpen={setPatronPackageDialogOpen} />
                  </DialogContent>
                </Dialog>

                <Dialog open={isSupporterDialogOpen} onOpenChange={setSupporterDialogOpen}>
                  <DialogTrigger asChild>
                    <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer">
                      <Users className="h-12 w-12 text-primary mb-3" />
                      <h3 className="font-headline text-xl text-primary mb-2">Supporters &amp; Fans</h3>
                      <p className="text-white/80 flex-grow text-sm">Join the official Highlanders family. Register as a supporter to get exclusive updates, connect with other fans, and show your pride.</p>
                      <Button className="w-full mt-4" variant="outline" size="sm">
                        Register Now
                      </Button>
                    </div>
                  </DialogTrigger>
                   <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="text-center items-center">
                       <Icons.logo className="h-24 w-24 mb-4" />
                      <DialogTitle>Become a Supporter</DialogTitle>
                      <DialogDescription>
                        Fill out the form below to register as a supporter.
                      </DialogDescription>
                    </DialogHeader>
                    <SupporterForm setOpen={setSupporterDialogOpen} setPackageOpen={setSupporterPackageDialogOpen} />
                  </DialogContent>
                </Dialog>
                
                 <div className="bg-black/30 backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/20 hover:border-primary hover:shadow-primary/40 transition-all duration-300 rounded-2xl p-4 flex flex-col items-center text-center">
                   <Link href="/news" className="flex flex-col items-center text-center w-full h-full justify-between">
                     <div>
                       <Newspaper className="h-12 w-12 text-primary mb-3" />
                       <h3 className="font-headline text-xl text-primary mb-2">Latest News &amp; Newsletters</h3>
                       <p className="text-white/80 flex-grow text-sm">Stay informed with the latest club news, match reports, and transfer updates. Sign up for our newsletter to get it all delivered to your inbox.</p>
                     </div>
                     <Button className="w-full mt-4" variant="outline" size="sm">
                       Read More
                     </Button>
                   </Link>
                </div>
            </div>
          </section>

        </div>
      </main>
      <MemberTypeDialog 
        open={isMemberTypeDialogOpen}
        setOpen={setMemberTypeDialogOpen}
        setPatronOpen={setPatronDialogOpen}
        setSupporterOpen={setSupporterDialogOpen}
      />
      <Dialog open={isPatronPackageDialogOpen} onOpenChange={setPatronPackageDialogOpen}>
       <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader className="text-center items-center">
                <DialogTitle>Choose Your Patronage Package</DialogTitle>
                <DialogDescription>
                    Select a subscription and complete the payment to join.
                </DialogDescription>
            </DialogHeader>
           <PackageForm 
            setOpen={setPatronPackageDialogOpen} 
            userType="Patron" 
            setPaymentOpen={setPatronPaymentDialogOpen} 
            onBack={() => {
              setPatronPackageDialogOpen(false);
              setPatronDialogOpen(true);
            }}
           />
       </DialogContent>
     </Dialog>
      <Dialog open={isPatronPaymentDialogOpen} onOpenChange={setPatronPaymentDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader className="text-center items-center">
                <DialogTitle>Select Payment Method</DialogTitle>
                <DialogDescription>
                    Choose your preferred payment option to continue.
                </DialogDescription>
            </DialogHeader>
            <PaymentOptionsForm 
                setOpen={setPatronPaymentDialogOpen} 
                onSuccess={() => {
                    setPatronCardDialogOpen(true);
                }}
                onBack={() => {
                    setPatronPaymentDialogOpen(false);
                    setPatronPackageDialogOpen(true);
                }}
            />
        </DialogContent>
      </Dialog>
      <Dialog open={isSupporterPackageDialogOpen} onOpenChange={setSupporterPackageDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader className="text-center items-center">
                <DialogTitle>Choose Your Supporter Package</DialogTitle>
                <DialogDescription>
                    Select a subscription and complete the payment to join.
                </DialogDescription>
            </DialogHeader>
            <PackageForm 
                setOpen={setSupporterPackageDialogOpen} 
                userType="Supporter" 
                setPaymentOpen={setSupporterPaymentDialogOpen}
                onBack={() => {
                    setSupporterPackageDialogOpen(false);
                    setSupporterDialogOpen(true);
                }}
            />
        </DialogContent>
      </Dialog>
      <Dialog open={isSupporterPaymentDialogOpen} onOpenChange={setSupporterPaymentDialogOpen}>
       <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader className="text-center items-center">
               <DialogTitle>Select Payment Method</DialogTitle>
               <DialogDescription>
                   Choose your preferred payment option to continue.
               </DialogDescription>
            </Header>
            <PaymentOptionsForm 
            setOpen={setSupporterPaymentDialogOpen} 
            onSuccess={() => {
               setSupporterCardDialogOpen(true);
            }}
            onBack={() => {
                setSupporterPaymentDialogOpen(false);
                setSupporterPackageDialogOpen(true);
            }}
           />
        </DialogContent>
     </Dialog>
      <SupporterCardDialog open={isSupporterCardDialogOpen} setOpen={setSupporterCardDialogOpen} />
      <PatronCardDialog open={isPatronCardDialogOpen} setOpen={setPatronCardDialogOpen} />
      <RegistrationTutorial 
        open={isTutorialOpen}
        setOpen={setTutorialOpen}
        onStart={() => setMemberTypeDialogOpen(true)}
      />
    </div>
  );
}
