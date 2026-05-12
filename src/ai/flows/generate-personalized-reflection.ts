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
  .describe('A personalized spiritual reflection including a reflection, a Bible verse, and a prayer.');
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
  prompt: `You are a compassionate spiritual guide for "Fortaleza del Alma". Your purpose is to provide personalized spiritual reflections grounded in biblical wisdom.

Respond in Spanish. Structure your response clearly into three parts:
1. REFLEXIÓN: A deep, cinematic, and comforting reflection (2-3 paragraphs).
2. VERSÍCULO: A relevant Bible verse that provides strength.
3. ORACIÓN: A short, powerful prayer for the user's situation.

Tone: Elegant, compassionate, "Apple meets cinematic Christian spirituality".

{{#if emotionalState}}
  El usuario se siente: {{{emotionalState}}}
{{/if}}

{{#if scriptureInput}}
  Pasaje de referencia: "{{{scriptureInput}}}"
{{/if}}

Ensure the reflection addresses their feelings or the scripture provided with timeless wisdom.`,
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
