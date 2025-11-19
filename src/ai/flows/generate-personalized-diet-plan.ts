'use server';

/**
 * @fileOverview Generates a personalized diet plan based on user profile information.
 *
 * - generatePersonalizedDietPlan - A function that generates the diet plan.
 * - GeneratePersonalizedDietPlanInput - The input type for the generatePersonalizedDietPlan function.
 * - GeneratePersonalizedDietPlanOutput - The return type for the generatePersonalizedDietPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedDietPlanInputSchema = z.object({
  name: z.string().describe("The user's name."),
  age: z.number().describe("The user's age."),
  gender: z.string().describe("The user's gender."),
  height: z.number().describe("The user's height in centimeters."),
  weight: z.number().describe("The user's weight in kilograms."),
  fitnessGoal: z.string().describe("The user's fitness goal (e.g., weight loss, muscle gain)."),
  currentFitnessLevel: z.string().describe("The user's current fitness level (Beginner / Intermediate / Advanced)."),
  workoutLocation: z.string().describe("The user's preferred workout location (Home / Gym / Outdoor)."),
  dietaryPreferences: z.string().describe("The user's dietary preferences (e.g., Veg, Non-Veg, Vegan, Keto, Vegetarian)."),
  allergies: z.string().optional().describe("The user's allergies, if any."),
  medicalHistory: z.string().optional().describe("The user's medical history, if any."),
  stressLevel: z.string().optional().describe("The user's stress level (Low / Medium / High)."),
});
export type GeneratePersonalizedDietPlanInput = z.infer<typeof GeneratePersonalizedDietPlanInputSchema>;

const GeneratePersonalizedDietPlanOutputSchema = z.object({
  dietPlan: z.string().describe('A personalized diet plan, including meal breakdowns for breakfast, lunch, dinner, and snacks.'),
});
export type GeneratePersonalizedDietPlanOutput = z.infer<typeof GeneratePersonalizedDietPlanOutputSchema>;

export async function generatePersonalizedDietPlan(input: GeneratePersonalizedDietPlanInput): Promise<GeneratePersonalizedDietPlanOutput> {
  return generatePersonalizedDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedDietPlanPrompt',
  input: {schema: GeneratePersonalizedDietPlanInputSchema},
  output: {schema: GeneratePersonalizedDietPlanOutputSchema},
  prompt: `You are an expert nutritionist. Generate a personalized diet plan for the user based on the following information.

User Details:
Name: {{{name}}}
Age: {{{age}}}
Gender: {{{gender}}}
Height: {{{height}}} cm
Weight: {{{weight}}} kg
Fitness Goal: {{{fitnessGoal}}}
Current Fitness Level: {{{currentFitnessLevel}}}
Workout Location: {{{workoutLocation}}}
Dietary Preferences: {{{dietaryPreferences}}}
Allergies: {{{allergies}}}
Medical History: {{{medicalHistory}}}
Stress Level: {{{stressLevel}}}

Instructions:
- The output MUST be in Markdown format.
- Treat "Veg" and "Vegetarian" as the same preference.
- Start with a main title: "# Daily Meal Plan".
- Create sections for each meal type: "### Breakfast", "### Lunch", "### Dinner", and "### Snacks".
- Under each section, list meal options as a bulleted list (e.g., "- Scrambled Eggs: with spinach and a side of whole-wheat toast.").
- Keep descriptions brief and to the point.
- Do not add any introductory or concluding paragraphs.
`,
});

const generatePersonalizedDietPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedDietPlanFlow',
    inputSchema: GeneratePersonalizedDietPlanInputSchema,
    outputSchema: GeneratePersonalizedDietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
