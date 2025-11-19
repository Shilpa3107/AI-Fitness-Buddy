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
  name: z.string().describe("The user's name."),
  age: z.number().describe("The user's age."),
  gender: z.string().describe("The user's gender."),
  height: z.number().describe("The user's height in centimeters."),
  weight: z.number().describe("The user's weight in kilograms."),
  fitnessGoal: z.string().describe("The user's fitness goal (e.g., Weight Loss, Muscle Gain)."),
  currentFitnessLevel: z.string().describe("The user's current fitness level (Beginner, Intermediate, Advanced)."),
  workoutLocation: z.string().describe("The user's preferred workout location (Home, Gym, Outdoor)."),
  medicalHistory: z.string().optional().describe("The user's medical history (optional)."),
  stressLevel: z.string().optional().describe("The user's stress level (optional)."),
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
  prompt: `You are a personal fitness coach. Generate a workout plan for the following user for all 7 days of the week.

User Details:
Name: {{{name}}}
Age: {{{age}}}
Gender: {{{gender}}}
Height: {{{height}}} cm
Weight: {{{weight}}} kg
Fitness Goal: {{{fitnessGoal}}}
Fitness Level: {{{currentFitnessLevel}}}
Workout Location: {{{workoutLocation}}}
{{#if medicalHistory}}Medical History: {{{medicalHistory}}}{{/if}}
{{#if stressLevel}}Stress Level: {{{stressLevel}}}{{/if}}

Instructions:
- The output MUST be in Markdown format.
- Create a plan for all 7 days of the week, including Sunday. Sunday can be a rest day or a light activity day.
- Start with a main title: "# Weekly Workout Schedule".
- Create sections for each day of the week (e.g., "### Monday: Chest Day", "### Tuesday: Leg Day", ..., "### Sunday: Rest & Recovery").
- Under each day, list exercises as a bulleted list (e.g., "- Push-ups: 3 sets of 12 reps.").
- Keep descriptions brief and to the point.
- Do not add any introductory or concluding paragraphs.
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
