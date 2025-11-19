'use server';

import { z } from 'zod';
import { generatePersonalizedWorkoutPlan } from '@/ai/flows/generate-personalized-workout-plan';
import { generatePersonalizedDietPlan } from '@/ai/flows/generate-personalized-diet-plan';
import { provideAiTipsAndMotivation } from '@/ai/flows/provide-ai-tips-and-motivation';
import { generateVisualRepresentation } from '@/ai/flows/generate-visual-representations';

const userProfileSchema = z.object({
    name: z.string().min(1, "Name is required"),
    age: z.coerce.number().min(1, "Age is required"),
    gender: z.string().min(1, "Gender is required"),
    height: z.coerce.number().min(1, "Height is required"),
    weight: z.coerce.number().min(1, "Weight is required"),
    fitnessGoal: z.string().min(1, "Fitness goal is required"),
    fitnessLevel: z.string().min(1, "Fitness level is required"),
    workoutLocation: z.string().min(1, "Workout location is required"),
    dietaryPreferences: z.string().min(1, "Dietary preferences are required"),
    allergies: z.string().optional(),
    medicalHistory: z.string().optional(),
    stressLevel: z.string().optional(),
});

export type Plan = {
    workoutPlan: string;
    dietPlan: string;
    aiTips: { tip: string; motivation: string; };
};

export async function generatePlansAction(formData: unknown): Promise<Plan | null> {
    const validation = userProfileSchema.safeParse(formData);

    if (!validation.success) {
        console.error("Form validation failed:", validation.error.flatten().fieldErrors);
        throw new Error('Invalid form data.');
    }
    const data = validation.data;

    try {
        const [workoutResult, dietResult, tipsResult] = await Promise.all([
            generatePersonalizedWorkoutPlan({
                name: data.name,
                age: data.age,
                gender: data.gender,
                height: data.height,
                weight: data.weight,
                fitnessGoal: data.fitnessGoal,
                currentFitnessLevel: data.fitnessLevel,
                workoutLocation: data.workoutLocation,
                medicalHistory: data.medicalHistory,
                stressLevel: data.stressLevel,
            }),
            generatePersonalizedDietPlan({
                name: data.name,
                age: data.age,
                gender: data.gender,
                height: data.height,
                weight: data.weight,
                fitnessGoal: data.fitnessGoal,
                currentFitnessLevel: data.fitnessLevel,
                workoutLocation: data.workoutLocation,
                dietaryPreferences: data.dietaryPreferences,
                allergies: data.allergies,
                medicalHistory: data.medicalHistory,
                stressLevel: data.stressLevel,
            }),
            provideAiTipsAndMotivation({
                fitnessGoal: data.fitnessGoal,
                currentFitnessLevel: data.fitnessLevel,
                workoutLocation: data.workoutLocation,
                dietaryPreferences: data.dietaryPreferences,
                medicalHistory: data.medicalHistory,
                stressLevel: data.stressLevel,
            }),
        ]);

        if (!workoutResult.workoutPlan || !dietResult.dietPlan || !tipsResult.tip) {
            throw new Error("One or more AI generation tasks failed to produce output.");
        }

        return {
            workoutPlan: workoutResult.workoutPlan,
            dietPlan: dietResult.dietPlan,
            aiTips: {
                tip: tipsResult.tip,
                motivation: tipsResult.motivation,
            },
        };

    } catch (error) {
        console.error("Error generating plans:", error);
        return null;
    }
}

export async function generateImageAction(itemDescription: string): Promise<{imageUrl: string} | null> {
    if (!itemDescription) {
        return null;
    }
    try {
        const result = await generateVisualRepresentation({ itemDescription });
        return result;
    } catch (error) {
        console.error("Error generating image:", error);
        return null;
    }
}
