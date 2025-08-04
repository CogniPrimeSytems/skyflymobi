
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function ManagementPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Users className="h-10 w-10 text-primary" />
            Management
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The dedicated team working behind the scenes.
          </p>
        </div>

        <Card className="shadow-lg">
           <CardHeader>
                <CardTitle>Our Management Team</CardTitle>
            </CardHeader>
          <CardContent className="p-8">
            <p className="text-muted-foreground">Information about the club's management team will be available here soon.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
