

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { clubHistory } from "@/lib/placeholder-data";
import { Trophy, Shield, User, Bot, Send } from "lucide-react";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { askArchives, AskArchivesInput } from '@/ai/flows/ask-archives-flow';
import { Skeleton } from '@/components/ui/skeleton';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

const AskTheArchives = () => {
    const [question, setQuestion] = useState('');
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleAskQuestion = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim() || isLoading) return;

        const newHumanMessage: ChatMessage = { role: 'user', content: question };
        setChatHistory(prev => [...prev, newHumanMessage]);
        setIsLoading(true);
        setQuestion('');

        try {
            const input: AskArchivesInput = { question };
            const response = await askArchives(input);
            const newAiMessage: ChatMessage = { role: 'assistant', content: response };
            setChatHistory(prev => [...prev, newAiMessage]);
        } catch (error) {
            console.error('Error asking archives:', error);
            const errorMessage: ChatMessage = { role: 'assistant', content: "Sorry, I couldn't get a response. Please try again." };
            setChatHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <Card className="shadow-2xl">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Bot className="h-6 w-6 text-primary" /> Ask the Archives
                </CardTitle>
                <CardDescription>
                    Have a question about the club's history? Our AI historian can help.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-64 w-full pr-4">
                    <div className="space-y-4">
                        {chatHistory.map((message, index) => (
                             <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                                {message.role === 'assistant' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback><Bot /></AvatarFallback>
                                    </Avatar>
                                )}
                                <div className={`rounded-lg p-3 text-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p>{message.content}</p>
                                </div>
                                 {message.role === 'user' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback><User /></AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                                <div className="rounded-lg p-3 text-sm bg-muted">
                                    <Skeleton className="h-4 w-24" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter>
                 <form onSubmit={handleAskQuestion} className="flex w-full items-center space-x-2">
                    <Input
                        id="question"
                        placeholder="e.g., When was the club founded?"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={isLoading}
                    />
                    <Button type="submit" disabled={isLoading}>
                       <Send className="h-4 w-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    )
}


export default function HistoryPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Legacy</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          From humble beginnings to a celebrated history. Explore the moments and people that made Mbabane Highlanders AM FC a giant of Eswatini football.
        </p>
      </div>

      <section className="mb-20">
        <div className="max-w-4xl mx-auto">
            <AskTheArchives />
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-headline font-bold text-center mb-10 flex items-center justify-center gap-3">
          <Trophy className="h-8 w-8 text-primary" />
          Club Milestones
        </h2>
        <div className="relative">
          {/* Vertical line for md and up */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border hidden md:block"></div>
          {/* Vertical line for mobile */}
          <div className="absolute left-6 h-full w-0.5 bg-border md:hidden"></div>
          
          <div className="space-y-12">
            {clubHistory.timeline.map((item, index) => (
              <div key={item.year} className="md:grid md:grid-cols-2 md:gap-x-12 relative group pl-12 md:pl-0">
                <div className={`flex md:justify-end ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  {/* Dot on the timeline */}
                   <div className="absolute top-1/2 -translate-y-1/2 left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-card"></div>
                  <div className={`text-3xl font-headline font-bold text-primary md:w-full ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} mb-2 md:mb-0`}>
                    {item.year}
                  </div>
                </div>

                <div className={`md:order-1 ${index % 2 === 0 ? 'md:order-2' : ''} transition-all duration-500 transform opacity-50 group-hover:opacity-100 ${index % 2 === 0 ? 'md:translate-x-4' : 'md:-translate-x-4'} group-hover:translate-x-0`}>
                  <Card className="shadow-lg hover:shadow-xl transition-shadow w-full">
                    <CardHeader>
                      <CardTitle className="font-headline text-xl">{item.event}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-headline font-bold text-center mb-10 flex items-center justify-center gap-3">
          <User className="h-8 w-8 text-primary" />
          Club Legends
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clubHistory.legends.map((legend) => (
            <Card key={legend.id} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow">
              <Shield className="h-16 w-16 mx-auto text-primary mb-4" />
              <h3 className="text-2xl font-headline font-bold">{legend.name}</h3>
              <p className="text-sm text-muted-foreground font-semibold">{legend.position}</p>
              <p className="text-sm text-muted-foreground">{legend.period}</p>
              <p className="mt-4 text-sm">{legend.achievement}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
