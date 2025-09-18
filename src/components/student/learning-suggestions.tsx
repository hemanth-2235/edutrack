'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';

import { getLearningSuggestions, type LearningSuggestionsOutput } from '@/ai/flows/ai-learning-suggestions';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Bot, BookMarked, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  careerGoals: z.string().min(10, 'Please describe your career goals in at least 10 characters.'),
  strengths: z.string().min(10, 'Please describe your strengths in at least 10 characters.'),
  interests: z.string().min(10, 'Please describe your interests in at least 10 characters.'),
});

export function LearningSuggestions() {
  const [suggestions, setSuggestions] = useState<LearningSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerGoals: '',
      strengths: '',
      interests: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await getLearningSuggestions(values);
      setSuggestions(result);
    } catch (error) {
      console.error('Error fetching learning suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get learning suggestions. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6" />
            AI Learning Assistant
          </CardTitle>
          <CardDescription>
            Tell us about yourself and we&apos;ll suggest personalized learning materials for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="careerGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Career Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Become a full-stack developer specializing in AI-powered applications."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="strengths"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Strengths</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Problem-solving, quick learning, Python programming." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Machine learning, web development, open-source projects." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Lightbulb className="mr-2 h-4 w-4" />
                )}
                Get Suggestions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Personalized Suggestions</CardTitle>
          <CardDescription>Here are some resources we think you&apos;ll find helpful.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
               <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            </div>
          )}
          {suggestions && suggestions.suggestions.length > 0 ? (
            <ul className="space-y-4">
              {suggestions.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <BookMarked className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium">{suggestion}</p>
                </li>
              ))}
            </ul>
          ) : (
            !isLoading && <p className="text-sm text-muted-foreground text-center py-10">Your suggestions will appear here once you submit your details.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
