'use server';

/**
 * @fileOverview Explains the basics of Unet and Singlenet neural network architectures.
 *
 * - summarizeNeuralNetworkArchitectures - A function that handles the summarization process.
 * - SummarizeNeuralNetworkArchitecturesInput - The input type for the summarizeNeuralNetworkArchitectures function.
 * - SummarizeNeuralNetworkArchitecturesOutput - The return type for the summarizeNeuralNetworkArchitectures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNeuralNetworkArchitecturesInputSchema = z.object({
  architecture1: z
    .string()
    .describe('The name of the first neural network architecture.'),
  architecture2: z
    .string()
    .describe('The name of the second neural network architecture.'),
});
export type SummarizeNeuralNetworkArchitecturesInput = z.infer<
  typeof SummarizeNeuralNetworkArchitecturesInputSchema
>;

const SummarizeNeuralNetworkArchitecturesOutputSchema = z.object({
  summary: z.string().describe('A summary of the two neural network architectures.'),
});
export type SummarizeNeuralNetworkArchitecturesOutput = z.infer<
  typeof SummarizeNeuralNetworkArchitecturesOutputSchema
>;

export async function summarizeNeuralNetworkArchitectures(
  input: SummarizeNeuralNetworkArchitecturesInput
): Promise<SummarizeNeuralNetworkArchitecturesOutput> {
  return summarizeNeuralNetworkArchitecturesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeNeuralNetworkArchitecturesPrompt',
  input: {
    schema: SummarizeNeuralNetworkArchitecturesInputSchema,
  },
  output: {
    schema: SummarizeNeuralNetworkArchitecturesOutputSchema,
  },
  prompt: `You are an AI expert specializing in explaining neural network architectures to non-technical users.\n\nYou will use this information to summarize the key aspects of the provided neural network architectures, making sure to cover their common use cases and basic methodology.\n\nExplain how the neural networks work, what they are used for, and why they are applicable to image classification.\n\nArchitecture 1: {{{architecture1}}}\nArchitecture 2: {{{architecture2}}}`,
});

const summarizeNeuralNetworkArchitecturesFlow = ai.defineFlow(
  {
    name: 'summarizeNeuralNetworkArchitecturesFlow',
    inputSchema: SummarizeNeuralNetworkArchitecturesInputSchema,
    outputSchema: SummarizeNeuralNetworkArchitecturesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
