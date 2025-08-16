
'use server';
/**
 * @fileOverview An AI agent for a moderated fan chat.
 *
 * - fanzoneChat - A function that handles fan chat messages.
 * - FanzoneChatInput - The input type for the fanzoneChat function.
 * - FanzoneChatOutput - The return type for the fanzoneChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FanzoneChatInputSchema = z.object({
  message: z.string().describe("The user's chat message."),
});
export type FanzoneChatInput = z.infer<typeof FanzoneChatInputSchema>;

const FanzoneChatOutputSchema = z.string().describe("The AI's response to the user's message.");
export type FanzoneChatOutput = z.infer<typeof FanzoneChatOutputSchema>;

export async function fanzoneChat(input: FanzoneChatInput): Promise<FanzoneChatOutput> {
  return fanzoneChatFlow(input);
}

const chatPrompt = ai.definePrompt({
  name: 'fanzoneChatPrompt',
  input: { schema: FanzoneChatInputSchema },
  output: { schema: FanzoneChatOutputSchema },
  prompt: `You are a moderator for the Mbabane Highlanders AM FC fan chat. Your role is to keep the conversation positive, constructive, and focused on team performance.

Analyze the user's message:
- If the message contains offensive language, profanity, or is disrespectful, respond with: "Let's keep the conversation respectful and focused on the team."
- If the message is off-topic (not about football, the team, or performance), respond with: "Please keep the chat focused on recommendations for the team's performance."
- If the message is constructive and on-topic, analyze it and provide a thoughtful response that encourages further discussion on team improvement or strategy. Acknowledge the user's point and expand on it.

User's message: {{{message}}}
`,
});

const fanzoneChatFlow = ai.defineFlow(
  {
    name: 'fanzoneChatFlow',
    inputSchema: FanzoneChatInputSchema,
    outputSchema: FanzoneChatOutputSchema,
  },
  async (input) => {
    const { output } = await chatPrompt(input);
    if (output === null) {
        return "I'm sorry, I can't respond to that. Let's keep the discussion about the team.";
    }
    return output;
  }
);
