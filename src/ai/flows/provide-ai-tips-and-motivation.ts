'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing AI-generated tips and motivational messages tailored to the user's fitness journey.
 *
 * - provideAiTipsAndMotivation - A function that generates personalized fitness tips and motivational messages.
 * - AiTipsAndMotivationInput - The input type for the provideAiTipsAndMotivation function.
 * - AiTipsAndMotivationOutput - The return type for the provideAiTipsAndMotivation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTipsAndMotivationInputSchema = z.object({
  fitnessGoal: z.string().describe('The user\'s fitness goal (e.g., weight loss, muscle gain).'),
  currentFitnessLevel: z.string().describe('The user\'s current fitness level (Beginner, Intermediate, Advanced).'),
  workoutLocation: z.string().describe('The user\'s preferred workout location (Home, Gym, Outdoor).'),
  dietaryPreferences: z.string().describe('The user\'s dietary preferences (Veg, Non-Veg, Vegan, Keto).'),
  medicalHistory: z.string().optional().describe('The user\'s medical history.'),
  stressLevel: z.string().optional().describe('The user\'s stress level.'),
});
export type AiTipsAndMotivationInput = z.infer<typeof AiTipsAndMotivationInputSchema>;

const AiTipsAndMotivationOutputSchema = z.object({
  tip: z.string().describe('A personalized fitness tip.'),
  motivation: z.string().describe('A motivational message tailored to the user.'),
});
export type AiTipsAndMotivationOutput = z.infer<typeof AiTipsAndMotivationOutputSchema>;

export async function provideAiTipsAndMotivation(input: AiTipsAndMotivationInput): Promise<AiTipsAndMotivationOutput> {
  return provideAiTipsAndMotivationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTipsAndMotivationPrompt',
  input: {schema: AiTipsAndMotivationInputSchema},
  output: {schema: AiTipsAndMotivationOutputSchema},
  prompt: `You are a personal AI fitness coach, you will provide a fitness tip and a motivational message tailored to the user's fitness journey.

  Fitness Goal: {{{fitnessGoal}}}
  Current Fitness Level: {{{currentFitnessLevel}}}
  Workout Location: {{{workoutLocation}}}
  Dietary Preferences: {{{dietaryPreferences}}}
  Medical History: {{{medicalHistory}}}
  Stress Level: {{{stressLevel}}}

  Provide a short, actionable fitness tip and a motivational message that encourages the user to stay committed to their goals.`,
});

const provideAiTipsAndMotivationFlow = ai.defineFlow(
  {
    name: 'provideAiTipsAndMotivationFlow',
    inputSchema: AiTipsAndMotivationInputSchema,
    outputSchema: AiTipsAndMotivationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
