'use server';

/**
 * @fileOverview Provides personalized learning recommendations based on student interests and career goals.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized learning recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  interests: z
    .string()
    .describe('The interests of the student, comma separated.'),
  careerGoals: z
    .string()
    .describe('The career goals of the student, comma separated.'),
  strengths: z.string().describe('The strengths of the student, comma separated.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  tutorials: z.array(z.string()).describe('A list of recommended tutorials.'),
  quizzes: z.array(z.string()).describe('A list of recommended quizzes.'),
  articles: z.array(z.string()).describe('A list of recommended articles.'),
  modules: z.array(z.string()).describe('A list of recommended modules.'),
  blogPosts: z.array(z.string()).describe('A list of recommended blog posts.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedLearningRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized learning recommendations based on a student's interests, career goals and strengths.

  Provide a list of tutorials, quizzes, articles, modules and blog posts that would be helpful for the student.

  Interests: {{{interests}}}
  Career Goals: {{{careerGoals}}}
  Strengths: {{{strengths}}}

  The tutorials, quizzes, articles, modules, and blog posts should be relevant and helpful for the student to achieve their career goals and align with their interests.
  Do not make up tutorial, quiz or article titles, they should be real and well known.
  Limit the number of recommendations to a maximum of 5 per category.
  `,
});

const personalizedLearningRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
