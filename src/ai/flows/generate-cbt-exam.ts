// src/ai/flows/generate-cbt-exam.ts
'use server';

/**
 * @fileOverview Generates a 10-question CBT exam based on a selected theme.
 *
 * - generateCBTExam - A function that generates the CBT exam.
 * - GenerateCBTExamInput - The input type for the generateCBTExam function.
 * - GenerateCBTExamOutput - The return type for the generateCBTExam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCBTExamInputSchema = z.object({
  theme: z.string().describe('The theme for the CBT exam.'),
});
export type GenerateCBTExamInput = z.infer<typeof GenerateCBTExamInputSchema>;

const GenerateCBTExamOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The question text.'),
      options: z.array(z.string()).describe('The multiple choice options.'),
      correctAnswer: z.string().describe('The correct answer for the question.'),
    })
  ).describe('An array of 10 CBT exam questions.'),
});
export type GenerateCBTExamOutput = z.infer<typeof GenerateCBTExamOutputSchema>;

export async function generateCBTExam(input: GenerateCBTExamInput): Promise<GenerateCBTExamOutput> {
  return generateCBTExamFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCBTExamPrompt',
  input: {schema: GenerateCBTExamInputSchema},
  output: {schema: GenerateCBTExamOutputSchema},
  prompt: `You are an expert in creating CBT exams. Generate a 10-question multiple-choice exam based on the following theme: {{{theme}}}.

Each question should have 4 answer options, and you should indicate the correct answer.

Ensure the output is a JSON object that conforms to the specified schema.

Example Output Format:
{
  "questions": [
    {
      "question": "Question 1 text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A"
    },
    {
      "question": "Question 2 text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option B"
    },
    // ... (8 more questions)
  ]
}
`,
});

const generateCBTExamFlow = ai.defineFlow(
  {
    name: 'generateCBTExamFlow',
    inputSchema: GenerateCBTExamInputSchema,
    outputSchema: GenerateCBTExamOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
