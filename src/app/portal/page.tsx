
'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icons } from "@/components/icons";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const PortalLoginForm = ({ title, description, portalType }: { title: string, description: string, portalType: 'efa' | 'ple' | 'ple-webapp' | 'merchant' }) => {
  const { signInWithEmail } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      // For admin, the portal type is passed to the dashboard
      if (data.email === 'admin@example.com') {
        await signInWithEmail(data.email, data.password);
        router.push(`/dashboard?portal=${portalType}`);
        toast({
          title: "Login Successful",
          description: `Welcome to the ${title}.`,
        });
      } else {
        await signInWithEmail(data.email, data.password);
        router.push("/dashboard");
         toast({
          title: "Login Successful",
          description: "Welcome back!",
        });
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid email or password.",
      });
    }
  };

  return (
    <Card className="w-full max-w-sm shadow-2xl bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="admin@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Your password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Login to Portal
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};


export default function PortalPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] animated-gradient-bg px-4 py-12">
        <div className="text-center mb-12">
            <Link href="/" className="inline-block mx-auto mb-4">
              <Icons.logo className="h-16 w-32" />
            </Link>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary-foreground">Skyfly.mobi Portals</h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Access your dedicated portal to manage your digital ecosystem.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-screen-xl">
             <PortalLoginForm 
                title="EFA Portal"
                description="Eswatini Football Authority administration."
                portalType="efa"
            />
            <PortalLoginForm 
                title="PLE Portal"
                description="Premier League of Eswatini administration."
                portalType="ple"
            />
             <PortalLoginForm 
                title="PLE Web App CMS"
                description="Content management for the PLE Web App."
                portalType="ple-webapp"
            />
             <PortalLoginForm 
                title="Merchant Portal"
                description="Manage your e-commerce storefront."
                portalType="merchant"
            />
        </div>
    </div>
  );
}
