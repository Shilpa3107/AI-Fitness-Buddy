'use client';
import type { Plan } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dumbbell, UtensilsCrossed, BrainCircuit, FileDown, RefreshCw } from 'lucide-react';
import { WorkoutPlan } from './WorkoutPlan';
import { DietPlan } from './DietPlan';
import { AiTips } from './AiTips';
import { useState } from 'react';
import { ImageGenerator } from './ImageGenerator';

type PlanDisplayProps = {
  plan: Plan;
  onRegenerate: () => void;
};

export function PlanDisplay({ plan, onRegenerate }: PlanDisplayProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');

  const handleItemClick = (item: string) => {
    setSelectedItem(item);
    setDialogOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="bg-muted/40">
        <div className="container mx-auto max-w-6xl py-8 px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="font-headline text-4xl font-bold tracking-tight">Your Personal AI Plan</h1>
                    <p className="text-muted-foreground mt-1">Here is your personalized workout and diet plan. Ready to start?</p>
                </div>
                <div className="flex gap-2 no-print">
                    <Button variant="outline" onClick={onRegenerate}>
                        <RefreshCw className="mr-2" />
                        Regenerate
                    </Button>
                    <Button onClick={handlePrint}>
                        <FileDown className="mr-2" />
                        Export PDF
                    </Button>
                </div>
            </div>
            
            <div id="print-area">
                <Tabs defaultValue="workout" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-6 no-print">
                        <TabsTrigger value="workout"><Dumbbell className="mr-2" />Workout</TabsTrigger>
                        <TabsTrigger value="diet"><UtensilsCrossed className="mr-2" />Diet</TabsTrigger>
                        <TabsTrigger value="tips"><BrainCircuit className="mr-2" />AI Tips</TabsTrigger>
                    </TabsList>

                    <TabsContent value="workout">
                        <Card>
                        <CardHeader>
                            <CardTitle>🏋️ Weekly Workout Plan</CardTitle>
                            <CardDescription>A complete guide to your exercises for the week. Click on an exercise name to see a visual.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <WorkoutPlan content={plan.workoutPlan} onItemClick={handleItemClick} />
                        </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="diet">
                        <Card>
                        <CardHeader>
                            <CardTitle>🥗 Daily Diet Plan</CardTitle>
                            <CardDescription>Your personalized meal plan for optimal nutrition. Click on a food item to see a visual.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <DietPlan content={plan.dietPlan} onItemClick={handleItemClick} />
                        </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="tips">
                        <AiTips tips={plan.aiTips} />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
      </div>
      <ImageGenerator
        isOpen={dialogOpen}
        setIsOpen={setDialogOpen}
        itemName={selectedItem}
      />
    </>
  );
}
