'use server';

/**
 * @fileOverview Flow to generate visual representations of exercises and meals.
 *
 * - generateVisualRepresentation - A function that generates an image based on a text description.
 * - GenerateVisualRepresentationInput - The input type for the generateVisualRepresentation function.
 * - GenerateVisualRepresentationOutput - The return type for the generateVisualRepresentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVisualRepresentationInputSchema = z.object({
  itemDescription: z.string().describe('The description of the exercise or meal item.'),
});
export type GenerateVisualRepresentationInput = z.infer<typeof GenerateVisualRepresentationInputSchema>;

const GenerateVisualRepresentationOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type GenerateVisualRepresentationOutput = z.infer<typeof GenerateVisualRepresentationOutputSchema>;

export async function generateVisualRepresentation(input: GenerateVisualRepresentationInput): Promise<GenerateVisualRepresentationOutput> {
  return generateVisualRepresentationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVisualRepresentationPrompt',
  input: {schema: GenerateVisualRepresentationInputSchema},
  output: {schema: GenerateVisualRepresentationOutputSchema},
  prompt: `Generate a realistic image based on the following description: {{{itemDescription}}}. Return the image as a data URI.`,
});

const generateVisualRepresentationFlow = ai.defineFlow(
  {
    name: 'generateVisualRepresentationFlow',
    inputSchema: GenerateVisualRepresentationInputSchema,
    outputSchema: GenerateVisualRepresentationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.itemDescription,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUrl: media.url};
  }
);
