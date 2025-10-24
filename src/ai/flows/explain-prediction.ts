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
  explanation: z.string().describe('Explanation of why the AI made the prediction, including confidence score and relevant neural network details.'),
});
export type ExplainPredictionOutput = z.infer<typeof ExplainPredictionOutputSchema>;

export async function explainPrediction(input: ExplainPredictionInput): Promise<ExplainPredictionOutput> {
  return explainPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPredictionPrompt',
  input: {schema: ExplainPredictionInputSchema},
  output: {schema: ExplainPredictionOutputSchema},
  prompt: `You are an AI expert explaining a skin cancer prediction to a user.\n\nGiven the AI predicted cancer type "{{cancerType}}" with confidence score {{confidence}}, explain why the AI might have made this prediction. Also include a brief explanation of Unet and Singlenet neural network architectures and why these are appropriate for this classification task. You should inform users of how AI makes predictions.\n\nThe explanation should be easy to understand for someone without a technical background. Be sure to mention the confidence score in the explanation.`,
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
