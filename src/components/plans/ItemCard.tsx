'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { generateImageAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

type ItemCardProps = {
  title: string;
  description: string;
};

export function ItemCard({ title, description }: ItemCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const fallbackImage = PlaceHolderImages.find(p => p.id === 'image-fallback');

  useEffect(() => {
    const generateImage = async () => {
      setIsLoading(true);
      try {
        const result = await generateImageAction(title);
        if (result?.imageUrl) {
          setImageUrl(result.imageUrl);
        } else {
          // Don't throw, just use fallback
          setImageUrl(fallbackImage?.imageUrl || '');
        }
      } catch (error) {
        console.error(error);
        toast({
            variant: 'destructive',
            title: 'Image Generation Failed',
            description: `Could not generate an image for "${title}". Using a fallback.`,
        });
        setImageUrl(fallbackImage?.imageUrl || '');
      } finally {
        setIsLoading(false);
      }
    };
    generateImage();
  }, [title, toast, fallbackImage]);

  return (
    <Card className="flex flex-col">
        <CardHeader>
            <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col justify-between gap-4">
            <div className="aspect-video w-full relative">
                {isLoading && (
                    <Skeleton className="h-full w-full rounded-md" />
                )}
                {imageUrl && !isLoading && (
                    <Image
                    src={imageUrl}
                    alt={`AI generated image of ${title}`}
                    fill
                    className="object-cover rounded-md"
                    data-ai-hint={title}
                    />
                )}
            </div>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </CardContent>
    </Card>
  );
}
