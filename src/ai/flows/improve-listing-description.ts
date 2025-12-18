'use server';

/**
 * @fileOverview A flow that refines a product listing description using AI-powered suggestions.
 *
 * - improveListingDescription - A function that refines the product listing description.
 * - ImproveListingDescriptionInput - The input type for the improveListingDescription function.
 * - ImproveListingDescriptionOutput - The return type for the improveListingDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveListingDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('The current product description.'),
  productFeatures: z.string().describe('Key features of the product (e.g., color, size).'),
  targetAudience: z.string().describe('The intended audience for the product.'),
  listingLayoutOptions: z
    .array(z.string())
    .describe('Different layout options for the listing description.'),
  selectedLayout: z
    .string()
    .optional()
    .describe('The layout option selected by the user.'),
});

export type ImproveListingDescriptionInput = z.infer<
  typeof ImproveListingDescriptionInputSchema
>;

const ImproveListingDescriptionOutputSchema = z.object({
  refinedDescription: z
    .string()
    .describe('The refined product description optimized for sales.'),
  reasoning: z
    .string()
    .optional()
    .describe('Reasoning for the final listing description.'),
});

export type ImproveListingDescriptionOutput = z.infer<
  typeof ImproveListingDescriptionOutputSchema
>;

export async function improveListingDescription(
  input: ImproveListingDescriptionInput
): Promise<ImproveListingDescriptionOutput> {
  return improveListingDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveListingDescriptionPrompt',
  input: {schema: ImproveListingDescriptionInputSchema},
  output: {schema: ImproveListingDescriptionOutputSchema},
  prompt: `You are an expert product description writer specializing in e-commerce listings.

You are tasked with refining a product description to make it more compelling and optimized for sales on Smartbiz.amazon.in.

Here's the initial product information:

Product Name: {{{productName}}}
Description: {{{productDescription}}}
Features: {{{productFeatures}}}
Target Audience: {{{targetAudience}}}

You have the following layout options for the listing description:

{{#each listingLayoutOptions}}
- {{{this}}}
{{/each}}

{{#if selectedLayout}}
The user has selected the following layout: {{{selectedLayout}}}
{{/if}}

Based on the above information, generate a refined product description that is engaging, informative, and optimized for conversions. Explain your reasoning for the description.
`,
});

const improveListingDescriptionFlow = ai.defineFlow(
  {
    name: 'improveListingDescriptionFlow',
    inputSchema: ImproveListingDescriptionInputSchema,
    outputSchema: ImproveListingDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
