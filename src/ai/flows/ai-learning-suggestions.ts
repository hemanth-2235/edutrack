'use server';

/**
 * @fileOverview An AI-powered learning suggestion agent.
 *
 * - getLearningSuggestions - A function that suggests tutorials, quizzes, and articles based on student interests and career goals.
 * - LearningSuggestionsInput - The input type for the getLearningSuggestions function.
 * - LearningSuggestionsOutput - The return type for the getLearningSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LearningSuggestionsInputSchema = z.object({
  careerGoals: z
    .string()
    .describe('The career goals of the student.'),
  strengths: z.string().describe('The strengths of the student.'),
  interests: z.string().describe('The interests of the student.'),
});
export type LearningSuggestionsInput = z.infer<typeof LearningSuggestionsInputSchema>;

const LearningSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of learning suggestions, including tutorials, quizzes, modules, and blog posts.'),
});
export type LearningSuggestionsOutput = z.infer<typeof LearningSuggestionsOutputSchema>;

export async function getLearningSuggestions(input: LearningSuggestionsInput): Promise<LearningSuggestionsOutput> {
  return learningSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'learningSuggestionsPrompt',
  input: {schema: LearningSuggestionsInputSchema},
  output: {schema: LearningSuggestionsOutputSchema},
  prompt: `You are an AI learning assistant that provides personalized learning suggestions to students based on their career goals, strengths, and interests.

  Provide a list of tutorials, quizzes, learning modules and medium blog posts tailored to the student.  Each suggestion should be no more than 20 words.

  Career Goals: {{{careerGoals}}}
  Strengths: {{{strengths}}}
  Interests: {{{interests}}}
  `,
});

const learningSuggestionsFlow = ai.defineFlow(
  {
    name: 'learningSuggestionsFlow',
    inputSchema: LearningSuggestionsInputSchema,
    outputSchema: LearningSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
