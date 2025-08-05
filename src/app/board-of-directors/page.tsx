
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";
import Image from "next/image";

const boardMembers = [
    { name: "Chief Ally Kgomongwe", title: "Managing Director", image: "https://placehold.co/400x400.png", hint: "male executive" },
    { name: "Benson Dlamini", title: "Board of Directors Secretary", image: "https://placehold.co/400x400.png", hint: "male corporate" },
    { name: "Musa Masuku", title: "Board Member", image: "https://placehold.co/400x400.png", hint: "executive portrait" },
    { name: "Bongani Shongwe", title: "Board Member", image: "https://placehold.co/400x400.png", hint: "male corporate professional" },
    { name: "Nandi Zulu", title: "Board Member", image: "https://placehold.co/400x400.png", hint: "corporate woman" },
    { name: "Lerato Mokoena", title: "Board Member", image: "https://placehold.co/400x400.png", hint: "female corporate" },
];

export default function BoardOfDirectorsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <User className="h-10 w-10 text-primary" />
            Board of Directors
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Meet the leaders guiding our club to success with vision and dedication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {boardMembers.map((member) => (
            <Card key={member.name} className="text-center overflow-hidden shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <div className="relative h-64 w-full">
                    <Image src={member.image} alt={member.name} data-ai-hint={member.hint} layout="fill" objectFit="cover" />
                </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-headline font-bold">{member.name}</h3>
                <p className="text-md text-primary font-semibold">{member.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
