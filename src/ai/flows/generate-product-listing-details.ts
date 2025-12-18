'use server';

/**
 * @fileOverview Generates product listing details for Smartbiz.amazon.in.
 *
 * - generateProductListingDetails - A function that generates the product listing details.
 * - GenerateProductListingDetailsInput - The input type for the generateProductListingDetails function.
 * - GenerateProductListingDetailsOutput - The return type for the generateProductListingDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductListingDetailsInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  description: z.string().describe('A detailed description of the product.'),
  mrp: z.number().describe('The Maximum Retail Price of the product.'),
  sellingPrice: z.number().describe('The selling price of the product.'),
  businessCategory: z.string().describe('The business category of the product.'),
  productCategory: z.string().describe('The product category.'),
  quantity: z.number().describe('The quantity of the product available.'),
  customSku: z.string().describe('The custom Stock Keeping Unit for the product.'),
  hsnCode: z.string().describe('The Harmonized System Nomenclature code for the product.'),
  features: z.string().describe('Key features of the product (e.g., color, size).'),
  seoKeywords: z.string().describe('SEO keywords for the product listing.'),
  layoutSuggestions: z.string().describe('Layout suggestions for the product description.'),
});
export type GenerateProductListingDetailsInput = z.infer<typeof GenerateProductListingDetailsInputSchema>;

const GenerateProductListingDetailsOutputSchema = z.object({
  listingDetails: z.string().describe('The formatted product listing details ready for copy-pasting.'),
});
export type GenerateProductListingDetailsOutput = z.infer<typeof GenerateProductListingDetailsOutputSchema>;

export async function generateProductListingDetails(input: GenerateProductListingDetailsInput): Promise<GenerateProductListingDetailsOutput> {
  return generateProductListingDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductListingDetailsPrompt',
  input: {schema: GenerateProductListingDetailsInputSchema},
  output: {schema: GenerateProductListingDetailsOutputSchema},
  prompt: `You are an expert in creating product listings for Smartbiz.amazon.in.

  Based on the following product details, generate a comprehensive product listing, formatted for easy copy-pasting.

  Product Name: {{{productName}}}
  Description: {{{description}}}
  MRP: {{{mrp}}}
  Selling Price: {{{sellingPrice}}}
  Business Category: {{{businessCategory}}}
  Product Category: {{{productCategory}}}
  Quantity: {{{quantity}}}
  Custom SKU: {{{customSku}}}
  HSN Code: {{{hsnCode}}}
  Features: {{{features}}}
  SEO Keywords: {{{seoKeywords}}}
  Layout Suggestions: {{{layoutSuggestions}}}

  Format the listing for optimal presentation on Smartbiz.amazon.in, ensuring all fields are clearly labeled and ready for immediate use.
  Include a section for SEO keywords to improve product visibility.
  Follow any formatting and structuring guidelines of Smartbiz.amazon.in.
  
  Ensure a professional and appealing product listing that maximizes sales potential.
  Remember the details have to be formatted for easy copy-pasting.
  Do not add extra information outside of listing details, it must be fully complete listing details.
  Make sure listing details is the only thing in your response.
  `,
});

const generateProductListingDetailsFlow = ai.defineFlow(
  {
    name: 'generateProductListingDetailsFlow',
    inputSchema: GenerateProductListingDetailsInputSchema,
    outputSchema: GenerateProductListingDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
