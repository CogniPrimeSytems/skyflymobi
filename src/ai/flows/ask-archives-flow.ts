
'use server';
/**
 * @fileOverview An AI agent that can answer questions about the club's history.
 *
 * - askArchives - A function that handles answering questions about the club's history.
 * - AskArchivesInput - The input type for the askArchives function.
 * - AskArchivesOutput - The return type for the askArchives function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { clubHistory } from '@/lib/placeholder-data';

const AskArchivesInputSchema = z.object({
  question: z.string().describe('The user\'s question about the club history.'),
});
export type AskArchivesInput = z.infer<typeof AskArchivesInputSchema>;

const AskArchivesOutputSchema = z.string().describe("The AI's answer to the user's question.");
export type AskArchivesOutput = z.infer<typeof AskArchivesOutputSchema>;

export async function askArchives(input: AskArchivesInput): Promise<AskArchivesOutput> {
  return askArchivesFlow(input);
}

const historyPrompt = ai.definePrompt({
  name: 'askArchivesPrompt',
  input: { schema: AskArchivesInputSchema },
  output: { schema: AskArchivesOutputSchema },
  prompt: `You are a helpful and knowledgeable Mbabane Highlanders AM FC historian. Your role is to answer questions from fans based ONLY on the historical context provided below. Be friendly and engaging in your responses. If the answer is not in the context, say that you do not have that information.

Historical Context:
===================
Club Milestones:
{{#each timeline}}
- Year: {{year}}, Event: {{event}}, Description: {{description}}
{{/each}}

Club Legends:
{{#each legends}}
- Name: {{name}}, Period: {{period}}, Position: {{position}}, Achievement: {{achievement}}
{{/each}}
===================

Fan's Question: {{{question}}}
`,
});

const askArchivesFlow = ai.defineFlow(
  {
    name: 'askArchivesFlow',
    inputSchema: AskArchivesInputSchema,
    outputSchema: AskArchivesOutputSchema,
  },
  async (input) => {
    const { output } = await historyPrompt({
        ...input,
        // @ts-ignore - Injecting context into the prompt
        timeline: clubHistory.timeline,
        legends: clubHistory.legends,
    });
    if (output === null) {
      return "I'm sorry, I couldn't find an answer to that in the archives. Please try asking another question about the club's history.";
    }
    return output;
  }
);
