
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Tag, Search, ShoppingCart, LayoutGrid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const teams = [
  { id: 'all', name: 'All Teams' },
  { id: 1, name: 'Mbabane Highlanders' },
  { id: 2, name: 'Mbabane Swallows' },
  { id: 3, name: 'Manzini Wanderers' },
  { id: 4, name: 'Green Mamba' },
  { id: 5, name: 'Royal Leopard' },
  { id: 6, name: 'Young Buffaloes' },
];

const categories = [
    {id: 'all', name: 'All Categories'},
    {id: 'jersey', name: 'Jerseys'},
    {id: 'scarf', name: 'Scarves'},
    {id: 'fan-gear', name: 'Fan Gear'},
];

const products = [
  {
    id: 1,
    teamId: 1,
    name: 'Highlanders Home Jersey 23/24',
    price: 799.99,
    image: 'https://picsum.photos/400/400?random=1',
    imageHint: 'soccer jersey',
    category: 'jersey',
    tags: ['new-arrival', 'home'],
  },
  {
    id: 2,
    teamId: 2,
    name: 'Swallows Away Jersey 23/24',
    price: 799.99,
    image: 'https://picsum.photos/400/400?random=2',
    imageHint: 'red jersey',
    category: 'jersey',
    tags: ['away'],
  },
  {
    id: 3,
    teamId: 3,
    name: 'Wanderers Classic Scarf',
    price: 249.99,
    image: 'https://picsum.photos/400/400?random=3',
    imageHint: 'team scarf',
    category: 'scarf',
    tags: ['fan-favorite'],
  },
  {
    id: 4,
    teamId: 1,
    name: 'Highlanders Training Top',
    price: 499.99,
    image: 'https://picsum.photos/400/400?random=4',
    imageHint: 'training shirt',
    category: 'jersey',
    tags: [],
  },
  {
    id: 5,
    teamId: 4,
    name: 'Green Mamba Home Jersey',
    price: 750.00,
    image: 'https://picsum.photos/400/400?random=5',
    imageHint: 'green jersey',
    category: 'jersey',
    tags: ['home'],
  },
  {
    id: 6,
    teamId: 5,
    name: 'Royal Leopard Supporters Cap',
    price: 199.99,
    image: 'https://picsum.photos/400/400?random=6',
    imageHint: 'baseball cap',
    category: 'fan-gear',
    tags: [],
  },
   {
    id: 7,
    teamId: 2,
    name: 'Swallows Fan Scarf',
    price: 249.99,
    image: 'https://picsum.photos/400/400?random=7',
    imageHint: 'red scarf',
    category: 'scarf',
    tags: ['fan-favorite'],
  },
  {
    id: 8,
    teamId: 3,
    name: 'Wanderers Home Jersey 23/24',
    price: 799.99,
    image: 'https://picsum.photos/400/400?random=8',
    imageHint: 'maroon jersey',
    category: 'jersey',
    tags: ['new-arrival', 'home'],
  },
];

export default function StorePage() {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const handleFilterChange = (team: string, category: string, search: string) => {
    let tempProducts = products;

    if (team !== 'all') {
      tempProducts = tempProducts.filter(p => p.teamId.toString() === team);
    }

    if (category !== 'all') {
        tempProducts = tempProducts.filter(p => p.category === category);
    }
    
    if (search) {
        tempProducts = tempProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    setFilteredProducts(tempProducts);
  };

  const handleTeamChange = (value: string) => {
    setSelectedTeam(value);
    handleFilterChange(value, selectedCategory, searchTerm);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    handleFilterChange(selectedTeam, value, searchTerm);
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    handleFilterChange(selectedTeam, selectedCategory, e.target.value);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Team Merchandise Store</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Get your official gear and support your favorite teams from the Premier League of Eswatini.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="sticky top-24 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Filter Products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search merchandise..." className="pl-9" value={searchTerm} onChange={handleSearchChange} />
                </div>
              <div>
                <h3 className="font-semibold mb-2">Filter by Team</h3>
                <Select onValueChange={handleTeamChange} defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a team" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map((team) => (
                      <SelectItem key={team.id} value={team.id.toString()}>{team.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Filter by Category</h3>
                 <Select onValueChange={handleCategoryChange} defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Products Grid */}
        <main className="lg:col-span-3">
           <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">{filteredProducts.length} Products Found</p>
            <div className="flex items-center gap-2">
                <span>View:</span>
                <Button variant={layout === 'grid' ? 'default' : 'ghost'} size="icon" onClick={() => setLayout('grid')}><LayoutGrid className="h-5 w-5" /></Button>
                <Button variant={layout === 'list' ? 'default' : 'ghost'} size="icon" onClick={() => setLayout('list')}><List className="h-5 w-5" /></Button>
            </div>
           </div>
           
            {filteredProducts.length > 0 ? (
                <div className={cn(
                    "transition-all duration-300",
                    layout === 'grid' 
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6' 
                        : 'flex flex-col gap-6'
                )}>
                {filteredProducts.map((product) => (
                  <Card key={product.id} className={cn(
                      "shadow-md hover:shadow-xl transition-shadow overflow-hidden flex",
                      layout === 'grid' ? 'flex-col' : 'flex-row items-center'
                  )}>
                    <div className={cn(
                        "relative bg-muted",
                        layout === 'grid' ? 'w-full aspect-square' : 'w-1/3 md:w-1/4 flex-shrink-0 aspect-square'
                    )}>
                      <Image
                        src={product.image}
                        alt={product.name}
                        data-ai-hint={product.imageHint}
                        fill
                        className="object-cover"
                      />
                       {product.tags.includes('new-arrival') && <Badge className="absolute top-2 left-2">New</Badge>}
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className={cn("font-semibold", layout === 'grid' ? 'text-base' : 'text-lg')}>{product.name}</h3>
                      <p className={cn("text-sm text-muted-foreground", layout === 'list' ? 'mb-4' : '')}>
                        {teams.find(t => t.id === product.teamId)?.name}
                      </p>
                      {layout === 'grid' && (
                        <div className="flex-grow" />
                      )}
                      <div className="flex items-center justify-between mt-4">
                        <p className="text-lg font-bold text-primary">R{product.price.toFixed(2)}</p>
                        <Button size="sm">
                           <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
                <Card className="h-64 flex flex-col items-center justify-center text-center p-8">
                    <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4"/>
                    <h3 className="font-headline text-xl">No Products Found</h3>
                    <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
                </Card>
            )}
        </main>
      </div>
    </div>
  );
}

    