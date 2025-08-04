
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

export default function BoardOfDirectorsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <User className="h-10 w-10 text-primary" />
            Board of Directors
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Meet the leaders guiding our club to success.
          </p>
        </div>

        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Our Board</CardTitle>
            </CardHeader>
          <CardContent className="p-8">
            <p className="text-muted-foreground">Information about the board of directors will be available here soon.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
