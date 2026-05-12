'use server';
/**
 * @fileOverview An AI agent that generates personalized spiritual reflections based on user input.
 *
 * - generatePersonalizedReflection - A function that handles the personalized reflection generation process.
 * - GeneratePersonalizedReflectionInput - The input type for the generatePersonalizedReflection function.
 * - GeneratePersonalizedReflectionOutput - The return type for the generatePersonalizedReflection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedReflectionInputSchema = z
  .object({
    emotionalState: z
      .string()
      .optional()
      .describe('The current emotional state of the user.'),
    scriptureInput: z
      .string()
      .optional()
      .describe(
        'A specific scripture reference or passage the user wants to reflect upon.'
      ),
  })
  .superRefine((data, ctx) => {
    if (!data.emotionalState && !data.scriptureInput) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Either emotionalState or scriptureInput must be provided.',
      });
    }
  });
export type GeneratePersonalizedReflectionInput = z.infer<
  typeof GeneratePersonalizedReflectionInputSchema
>;

const GeneratePersonalizedReflectionOutputSchema = z
  .string()
  .describe('A personalized spiritual reflection based on biblical wisdom.');
export type GeneratePersonalizedReflectionOutput = z.infer<
  typeof GeneratePersonalizedReflectionOutputSchema
>;

export async function generatePersonalizedReflection(
  input: GeneratePersonalizedReflectionInput
): Promise<GeneratePersonalizedReflectionOutput> {
  return generatePersonalizedReflectionFlow(input);
}

const personalizedReflectionPrompt = ai.definePrompt({
  name: 'personalizedReflectionPrompt',
  input: {schema: GeneratePersonalizedReflectionInputSchema},
  output: {schema: GeneratePersonalizedReflectionOutputSchema},
  prompt: `You are a compassionate spiritual guide for the "Fortaleza del Alma" brand. Your purpose is to provide personalized spiritual reflections grounded in biblical wisdom, offering comfort, guidance, and upliftment.

Craft a reflection that is ultra-cinematic, emotionally powerful, and speaks to the modern spiritual seeker. Use elegant language and a comforting, inspiring tone.

${'{{#if emotionalState}}'}

  The user is currently feeling: {{{emotionalState}}}
  Please provide a reflection that addresses this emotional state, offering comfort and perspective from biblical wisdom.

${'{{/if}}'}

${'{{#if scriptureInput}}'}

  The user has provided the following scripture or passage for reflection: "{{{scriptureInput}}}"
  Please provide a reflection that delves into this scripture, extracting timeless biblical wisdom and applying it to modern life for spiritual growth and understanding.

${'{{/if}}'}

Ensure the reflection is deeply meaningful, immersive, and spiritually uplifting, aligning with the brand's aesthetic of "Apple meets cinematic Christian spirituality".`,
});

const generatePersonalizedReflectionFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedReflectionFlow',
    inputSchema: GeneratePersonalizedReflectionInputSchema,
    outputSchema: GeneratePersonalizedReflectionOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedReflectionPrompt(input);
    return output!;
  }
);
