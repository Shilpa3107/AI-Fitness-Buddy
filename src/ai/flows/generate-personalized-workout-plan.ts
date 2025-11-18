'use server';

/**
 * @fileOverview Generates a personalized workout plan based on user profile details.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - WorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutPlanInputSchema = z.object({
  name: z.string().describe('The user\'s name.'),
  age: z.number().describe('The user\'s age.'),
  gender: z.string().describe('The user\'s gender.'),
  height: z.number().describe('The user\'s height in centimeters.'),
  weight: z.number().describe('The user\'s weight in kilograms.'),
  fitnessGoal: z.string().describe('The user\'s fitness goal (e.g., Weight Loss, Muscle Gain).'),
  fitnessLevel: z.string().describe('The user\'s current fitness level (Beginner, Intermediate, Advanced).'),
  workoutLocation: z.string().describe('The user\'s preferred workout location (Home, Gym, Outdoor).'),
  medicalHistory: z.string().optional().describe('The user\'s medical history (optional).'),
  stressLevel: z.string().optional().describe('The user\'s stress level (optional).'),
});
export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

const WorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('A personalized workout plan based on the user\'s profile.'),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

export async function generatePersonalizedWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const workoutPlanPrompt = ai.definePrompt({
  name: 'workoutPlanPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `You are a personal fitness coach. Generate a workout plan for the following user:

Name: {{{name}}}
Age: {{{age}}}
Gender: {{{gender}}}
Height: {{{height}}} cm
Weight: {{{weight}}} kg
Fitness Goal: {{{fitnessGoal}}}
Fitness Level: {{{fitnessLevel}}}
Workout Location: {{{workoutLocation}}}

{{#if medicalHistory}}
Medical History: {{{medicalHistory}}}
{{/if}}

{{#if stressLevel}}
Stress Level: {{{stressLevel}}}
{{/if}}

Provide a workout plan with daily exercise routines, sets, reps, and rest times. Ensure the plan is safe and effective for their fitness level and goals. Focus on making it actionable, avoid motivational pep talk.
`,
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await workoutPlanPrompt(input);
    return output!;
  }
);
