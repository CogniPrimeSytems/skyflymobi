
'use client';
import { Card, CardContent } from "@/components/ui/card";
import { Camera } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const galleryImages = [
  { id: 1, src: "https://placehold.co/800x600.png", alt: "Match day action", hint: "soccer match" },
  { id: 2, src: "https://placehold.co/600x800.png", alt: "Player celebrating a goal", hint: "goal celebration" },
  { id: 3, src: "https://placehold.co/800x600.png", alt: "Team huddle before the game", hint: "team huddle" },
  { id: 4, src: "https://placehold.co/800x600.png", alt: "Fans in the stadium", hint: "soccer fans" },
  { id: 5, src: "https://placehold.co/600x800.png", alt: "Training session", hint: "soccer training" },
  { id: 6, src: "https://placehold.co/800x600.png", alt: "Trophy presentation", hint: "champions trophy" },
  { id: 7, src: "https://placehold.co/800x600.png", alt: "A spectacular save by the keeper", hint: "goalkeeper save" },
  { id: 8, src: "https://placehold.co/600x800.png", alt: "Club legend signing autographs", hint: "player autograph" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
          <Camera className="h-10 w-10 text-primary" />
          Gallery
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A collection of moments from our journey, capturing the passion and pride of the Highlanders.
        </p>
      </div>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {galleryImages.map((image) => (
           <Dialog key={image.id}>
             <DialogTrigger asChild>
                <div className="relative break-inside-avoid group cursor-pointer">
                    <Image
                    src={image.src}
                    alt={image.alt}
                    data-ai-hint={image.hint}
                    width={500}
                    height={700}
                    className="rounded-lg shadow-lg hover:shadow-primary/30 transition-all duration-300 w-full"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white font-bold">View</span>
                    </div>
                </div>
             </DialogTrigger>
              <DialogContent className="max-w-3xl p-0 border-0">
                  <Image src={image.src} alt={image.alt} width={1200} height={800} className="rounded-lg w-full h-auto" />
              </DialogContent>
           </Dialog>
        ))}
      </div>
    </div>
  );
}
