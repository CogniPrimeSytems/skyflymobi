
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Globe } from "lucide-react";

const ambassadors = [
  {
    name: "Jabulani 'JBC' Maseko",
    region: "South Africa (Gauteng)",
    bio: "A former club captain and legend, 'JBC' now promotes the Highlanders brand and scouts for talent in the Gauteng region.",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "man portrait"
  },
  {
    name: "Nandi Dlamini",
    region: "United Kingdom (London)",
    bio: "Based in London, Nandi organizes supporter events for the diaspora and forges partnerships with UK-based organizations.",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "woman portrait"
  },
  {
    name: "Sipho 'Skhokho' Gamedze",
    region: "United States (Dallas, TX)",
    bio: "A lifelong fan living in Texas, 'Skhokho' manages the official US supporters club and coordinates charity events.",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "male portrait"
  },
   {
    name: "Zodwa Mahlangu",
    region: "Mozambique (Maputo)",
    bio: "Zodwa connects with our Mozambican fanbase and builds relationships with local football clubs and businesses.",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "professional woman"
  },
];

export default function AmbassadorsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Globe className="h-10 w-10 text-primary" />
            Ambassadors
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Our proud representatives around the world, flying the Highlanders flag high.
          </p>
        </div>

        <Card className="shadow-lg">
           <CardHeader>
                <CardTitle>Club Ambassadors</CardTitle>
            </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              {ambassadors.map((ambassador) => (
                <div key={ambassador.name} className="flex items-start gap-6">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={ambassador.avatar} data-ai-hint={ambassador.avatarHint} />
                    <AvatarFallback>{ambassador.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-headline font-bold">{ambassador.name}</h3>
                    <p className="text-md font-semibold text-primary">{ambassador.region}</p>
                    <p className="mt-2 text-muted-foreground">{ambassador.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
