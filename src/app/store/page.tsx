import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/placeholder-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart } from "lucide-react";

export default function StorePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Official Club Store</h1>
        <p className="mt-4 text-lg text-muted-foreground">Wear the colors with pride. Get your official Mbabane Highlanders gear here.</p>
      </div>

      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h2 className="text-2xl font-headline font-semibold">All Products</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">Filter by:</span>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="jerseys">Jerseys</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
              <SelectItem value="headwear">Headwear</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
            <Link href="#">
              <div className="relative aspect-square w-full">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  data-ai-hint={product.imageHint}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                <Badge variant="destructive" className="absolute top-2 right-2">New</Badge>
              </div>
            </Link>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{product.category}</p>
              <h3 className="font-headline font-semibold text-lg truncate group-hover:text-primary transition-colors">
                <Link href="#">{product.name}</Link>
              </h3>
            </CardContent>
            <CardFooter className="flex justify-between items-center p-4 pt-0">
              <p className="text-lg font-bold text-primary">R {product.price.toFixed(2)}</p>
              <Button size="sm">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
