
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, GraduationCap, HandHelping } from "lucide-react";
import Image from 'next/image';

const initiatives = [
    {
        icon: Users,
        title: "Youth Soccer Development",
        description: "Providing free, professional soccer coaching and life skills training to underprivileged children in communities across Eswatini.",
    },
    {
        icon: GraduationCap,
        title: "Educational Support",
        description: "Funding educational opportunities, from school fees to university scholarships, for promising young students and athletes.",
    },
    {
        icon: HandHelping,
        title: "Community Upliftment",
        description: "Partnering with local charities to support food drives, health screenings, and infrastructure projects in vulnerable communities.",
    },
];

export default function HighlandersCaresPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
          <Heart className="h-10 w-10 text-primary" />
          Highlanders Cares
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Our commitment to uplifting the communities that support us. Highlanders Cares is the heart of our social responsibility, driven by our MD Chief Ally Kgomongwe.
        </p>
      </div>

      <Card className="shadow-2xl overflow-hidden mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
                <CardHeader className="p-0">
                    <CardTitle className="font-headline text-3xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                    <p className="text-muted-foreground">
                        The Highlanders Cares foundation, the official community arm of Mbabane Highlanders, is dedicated to leveraging the power of football to create positive and lasting social change. We believe in investing in the future of Eswatini by focusing on youth development, education, and community well-being.
                    </p>
                    <Button className="mt-6">Get Involved</Button>
                </CardContent>
            </div>
            <div className="relative h-64 md:h-auto">
                <Image src="https://placehold.co/800x600.png" data-ai-hint="community charity" alt="Community work" layout="fill" objectFit="cover" />
            </div>
        </div>
      </Card>
      
      <div>
         <h2 className="text-3xl font-headline font-bold text-center mb-10">Our Key Initiatives</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((item, index) => (
                <Card key={index} className="text-center p-6 shadow-lg hover:shadow-primary/20 transition-all">
                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                            <item.icon className="h-10 w-10 text-primary" />
                        </div>
                    </div>
                    <h3 className="text-xl font-headline font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground mt-2">{item.description}</p>
                </Card>
            ))}
         </div>
      </div>

    </div>
  );
}
