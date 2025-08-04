
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Home, Dumbbell, Shield, BedDouble } from "lucide-react";
import Image from 'next/image';

export default function RoyalRanchPage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Home className="h-10 w-10 text-primary" />
            Royal Ranch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Welcome to the home of the Highlanders. The Royal Ranch is our state-of-the-art training and development center.
            </p>
        </div>

        <Card className="shadow-xl overflow-hidden mb-12">
             <div className="relative h-[400px] w-full">
                <Image src="https://placehold.co/1200x500.png" data-ai-hint="sports facility" alt="Royal Ranch aerial view" layout="fill" objectFit="cover" />
             </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-headline font-bold mb-4">A Hub of Excellence</h2>
                <p className="text-muted-foreground mb-4">
                    Nestled in the serene landscapes of Ezulwini Valley, the Royal Ranch is more than just a training ground; it's the beating heart of Mbabane Highlanders FC. This cutting-edge facility was designed to provide our players, from the first team to the youth academy, with the best possible environment to develop and succeed.
                </p>
                <p className="text-muted-foreground">
                    The Ranch embodies our commitment to professionalism and our ambition to compete at the highest level, both domestically and on the continental stage.
                </p>
            </div>
             <div className="grid grid-cols-2 gap-6">
                <Card className="p-4 text-center">
                    <Dumbbell className="h-10 w-10 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">High-Performance Gym</h3>
                </Card>
                <Card className="p-4 text-center">
                    <Shield className="h-10 w-10 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Pristine Pitches</h3>
                </Card>
                 <Card className="p-4 text-center">
                    <BedDouble className="h-10 w-10 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Player Accommodation</h3>
                </Card>
                <Card className="p-4 text-center">
                    <Home className="h-10 w-10 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Clubhouse & Offices</h3>
                </Card>
            </div>
        </div>

        </div>
    </div>
  );
}
