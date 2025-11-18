'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { generateImageAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ImageGeneratorProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  itemName: string;
};

export function ImageGenerator({ isOpen, setIsOpen, itemName }: ImageGeneratorProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const fallbackImage = PlaceHolderImages.find(p => p.id === 'image-fallback');

  useEffect(() => {
    if (isOpen && itemName) {
      const generateImage = async () => {
        setIsLoading(true);
        setImageUrl(null);
        try {
          const result = await generateImageAction(itemName);
          if (result?.imageUrl) {
            setImageUrl(result.imageUrl);
          } else {
            throw new Error('Failed to generate image.');
          }
        } catch (error) {
          console.error(error);
          toast({
            variant: 'destructive',
            title: 'Image Generation Failed',
            description: `Could not generate an image for "${itemName}". Please try again.`,
          });
          setImageUrl(fallbackImage?.imageUrl || '');
        } finally {
          setIsLoading(false);
        }
      };
      generateImage();
    }
  }, [isOpen, itemName, toast, fallbackImage]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{itemName}</DialogTitle>
          <DialogDescription>
            Here is an AI-generated visual representation.
          </DialogDescription>
        </DialogHeader>
        <div className="aspect-square w-full relative mt-4">
          {isLoading && (
             <Skeleton className="h-full w-full rounded-md" />
          )}
          {imageUrl && !isLoading && (
            <Image
              src={imageUrl}
              alt={`AI generated image of ${itemName}`}
              fill
              className="object-cover rounded-md"
              data-ai-hint={itemName}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
