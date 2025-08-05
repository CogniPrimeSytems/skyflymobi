
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import Image from "next/image";

const managementTeam = [
  { name: "Kenneth Dlamini", role: "General Manager", image: "https://placehold.co/400x400.png", hint: "man smiling" },
  { name: "Celucolo 'Dino' Dlamini", role: "Head of Operations & CEO", image: "https://placehold.co/400x400.png", hint: "woman professional" },
  { name: "Solomon 'Solly' Luvhengo", role: "Technical Director", image: "https://placehold.co/400x400.png", hint: "male coach" },
  { name: "Fikile Nkosi", role: "Marketing Manager", image: "https://placehold.co/400x400.png", hint: "professional woman" },
  { name: "Sifiso Dlamini", role: "Youth Academy Director", image: "https://placehold.co/400x400.png", hint: "man outside" },
  { name: "Paul 'Cruiser' Manual", role: "Logistics Manager", image: "https://placehold.co/400x400.png", hint: "man professional" },
];

export default function ManagementPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Users className="h-10 w-10 text-primary" />
            Management
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The dedicated team working behind the scenes to drive our club forward.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {managementTeam.map((member) => (
                <Card key={member.name} className="group overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-72 w-full">
                        <Image 
                            src={member.image} 
                            alt={`Portrait of ${member.name}`}
                            data-ai-hint={member.hint}
                            layout="fill"
                            objectFit="cover"
                            className="group-hover:scale-105 transition-transform"
                        />
                    </div>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                        <p className="text-primary font-semibold">{member.role}</p>
                    </CardHeader>
                </Card>
            ))}
        </div>

      </div>
    </div>
  );
}
