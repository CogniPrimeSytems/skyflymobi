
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

export default function LoginPage() {
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (role: 'admin' | 'user') => {
    try {
      const email = role === 'admin' ? 'admin@example.com' : 'user@example.com';
      await signInWithEmail(email, 'password'); // Password can be anything for mock
      router.push("/dashboard");
       toast({
        title: "Login Successful",
        description: `You are now logged in as ${role}.`,
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message,
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Sign-In Failed",
        description: error.message,
      });
    }
  };


  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] animated-gradient-bg px-4 py-12">
      <div className="animated-border-card rounded-lg">
        <Card className="w-full max-w-sm mx-auto shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <Link href="/" className="inline-block mx-auto">
              <Icons.logo className="h-24 w-24" />
            </Link>
            <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
            <CardDescription>
              Select a role to log in
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
               <Button onClick={() => handleLogin('admin')} className="w-full">
                  Login as Admin
                </Button>
                <Button onClick={() => handleLogin('user')} className="w-full" variant="secondary">
                  Login as User
                </Button>
            </div>
             <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card/80 backdrop-blur-sm px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
              Login with Google
            </Button>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
