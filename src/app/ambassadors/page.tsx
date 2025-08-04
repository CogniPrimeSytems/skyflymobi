
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe } from "lucide-react";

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
            Our proud representatives around the world.
          </p>
        </div>

        <Card className="shadow-lg">
           <CardHeader>
                <CardTitle>Club Ambassadors</CardTitle>
            </CardHeader>
          <CardContent className="p-8">
            <p className="text-muted-foreground">Information about the club's ambassadors will be available here soon.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
