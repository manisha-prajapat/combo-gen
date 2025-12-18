'use server';

/**
 * @fileOverview An AI agent that suggests appropriate business and product categories for Smartbiz.amazon.in.
 *
 * - categorizeProduct - A function that suggests product categories.
 * - CategorizeProductInput - The input type for the categorizeProduct function.
 * - CategorizeProductOutput - The return type for the categorizeProduct function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeProductInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A detailed description of the product.'),
});
export type CategorizeProductInput = z.infer<typeof CategorizeProductInputSchema>;

const CategorizeProductOutputSchema = z.object({
  businessCategory: z.string().describe('The suggested business category for the product on Smartbiz.amazon.in.'),
  productCategory: z.string().describe('The suggested product category for the product on Smartbiz.amazon.in.'),
});
export type CategorizeProductOutput = z.infer<typeof CategorizeProductOutputSchema>;

export async function categorizeProduct(input: CategorizeProductInput): Promise<CategorizeProductOutput> {
  return categorizeProductFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeProductPrompt',
  input: {schema: CategorizeProductInputSchema},
  output: {schema: CategorizeProductOutputSchema},
  prompt: `You are an expert in categorizing products for Smartbiz.amazon.in.
  Given the product name and description, suggest the most appropriate business and product categories.

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}

  Please provide the business category and product category for this product.
  Format your response as a JSON object:
  {
    "businessCategory": "suggested business category",
    "productCategory": "suggested product category"
  }`,
});

const categorizeProductFlow = ai.defineFlow(
  {
    name: 'categorizeProductFlow',
    inputSchema: CategorizeProductInputSchema,
    outputSchema: CategorizeProductOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
