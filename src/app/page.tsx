'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { UserProfileForm } from '@/components/forms/UserProfileForm';
import { PlanDisplay } from '@/components/plans/PlanDisplay';
import { generatePlansAction } from '@/app/actions';
import type { Plan } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFormSubmit = async (data: any) => {
    setIsLoading(true);
    setPlan(null);
    try {
      const result = await generatePlansAction(data);
      if (result) {
        setPlan(result);
      } else {
        throw new Error('Failed to generate plan. The result was empty.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Plan',
        description: 'An unexpected error occurred. Please try again later.',
      });
      setPlan(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    setPlan(null);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="font-headline text-2xl font-bold">Generating Your Personalized Plan...</h2>
        <p className="max-w-md text-muted-foreground">
          Our AI is crafting the perfect workout and diet just for you. This might take a moment.
        </p>
      </div>
    );
  }

  if (plan) {
    return <PlanDisplay plan={plan} onRegenerate={handleRegenerate} />;
  }

  return (
    <div className="container mx-auto max-w-6xl py-8 px-4">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-4">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
                Craft Your Ultimate Fitness Journey
            </h1>
            <p className="text-lg text-muted-foreground">
                Tell us about yourself, and our AI will generate a hyper-personalized workout and diet plan to help you achieve your goals faster than ever.
            </p>
            {heroImage && (
                <div className="md:hidden rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        width={1200}
                        height={800}
                        className="w-full h-auto object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                </div>
            )}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                {isClient ? (
                  <UserProfileForm onSubmit={handleFormSubmit} isSubmitting={isLoading} />
                ) : (
                  <div className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-12 w-full mt-4" />
                  </div>
                )}
              </CardContent>
            </Card>
        </div>
        {heroImage && (
            <div className="hidden md:block rounded-lg overflow-hidden shadow-2xl aspect-[4/3] relative">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                    priority
                />
            </div>
        )}
       </div>
    </div>
  );
}
