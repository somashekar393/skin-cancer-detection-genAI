'use server';
/**
 * @fileOverview Explains skin cancer prediction using GenAI.
 *
 * - explainPrediction - A function that explains the prediction.
 * - ExplainPredictionInput - The input type for the explainPrediction function.
 * - ExplainPredictionOutput - The return type for the explainPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPredictionInputSchema = z.object({
  cancerType: z.string().describe('The predicted type of skin cancer.'),
  confidence: z.number().describe('The confidence score of the prediction (0-1).'),
});
export type ExplainPredictionInput = z.infer<typeof ExplainPredictionInputSchema>;

const ExplainPredictionOutputSchema = z.object({
  lesionName: z.string().describe('Simple name of the skin lesion.'),
  description: z.string().describe('A simple 3-5 line description of the skin lesion.'),
});
export type ExplainPredictionOutput = z.infer<typeof ExplainPredictionOutputSchema>;

export async function explainPrediction(input: ExplainPredictionInput): Promise<ExplainPredictionOutput> {
  return explainPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPredictionPrompt',
  input: {schema: ExplainPredictionInputSchema},
  output: {schema: ExplainPredictionOutputSchema},
  prompt: `You are an AI expert explaining a skin cancer prediction to a user.\n\nGiven the AI predicted cancer type "{{cancerType}}", provide a simple name for the lesion and a simple 3-5 line description. The description should be easy to understand for someone without a technical background.`,
});

const explainPredictionFlow = ai.defineFlow(
  {
    name: 'explainPredictionFlow',
    inputSchema: ExplainPredictionInputSchema,
    outputSchema: ExplainPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
