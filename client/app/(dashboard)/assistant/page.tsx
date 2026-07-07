"use client";

import { useState, useRef, useEffect } from "react";
import { aiService } from "@/services/ai.service";
import { ChatMessage } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentUser } from "@/hooks/useAuth";
import { Bot, Send, User, Loader2, Sparkles, Code2, FileText, LayoutTemplate } from "lucide-react";
import dynamic from "next/dynamic";
import remarkGfm from "remark-gfm";

const ReactMarkdown = dynamic(() => import("react-markdown"), { ssr: false });

const SUGGESTED_PROMPTS = [
  { icon: <Code2 className="w-4 h-4" />, text: "How do I optimize a React app?" },
  { icon: <LayoutTemplate className="w-4 h-4" />, text: "Guide me through system design for a chat app." },
  { icon: <FileText className="w-4 h-4" />, text: "What are some good action verbs for my resume?" }
];

export default function AssistantPage() {
  const { data: user } = useCurrentUser();
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: "assistant",
    content: "Hi there! I'm your InterviewHub AI assistant. I can help you with system design, algorithms, resume reviews, and general interview prep. How can I help you today?"
  }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    
    const query = customPrompt || input;
    if (!query.trim() || isLoading) return;

    setInput("");
    setIsLoading(true);

    const userMessage: ChatMessage = { role: "user", content: query };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);

    try {
      // In this example, we use the non-streaming chat API to keep it simple,
      // but you can easily swap this to use the streamChat helper.
      const response = await aiService.chat(newMessages);
      
      setMessages([...newMessages, { role: "assistant", content: response }]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      setMessages([...newMessages, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          AI Assistant
        </h1>
        <p className="text-muted-foreground mt-1">
          Your personal AI for interview preparation.
        </p>
      </div>

      <Card className="flex-1 flex flex-col shadow-sm border overflow-hidden bg-background">
        
        {/* Chat Messages Area */}
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6" ref={scrollRef}>
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <Avatar className="w-8 h-8 mt-1 border border-primary/20 bg-primary/10">
                  <AvatarFallback className="bg-transparent text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
                </Avatar>
              )}
              
              <div 
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3.5 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                    : 'bg-muted/50 rounded-tl-sm border'
                }`}
              >
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                ) : (
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <Avatar className="w-8 h-8 mt-1 border">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4 justify-start">
              <Avatar className="w-8 h-8 border border-primary/20 bg-primary/10">
                <AvatarFallback className="bg-transparent text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
              </Avatar>
              <div className="bg-muted/50 rounded-2xl rounded-tl-sm border px-5 py-4 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-primary/80 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </CardContent>

        {/* Input Area */}
        <div className="p-4 sm:p-6 border-t bg-muted/10">
          
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <Button 
                  key={i} 
                  variant="outline" 
                  size="sm" 
                  className="bg-background text-xs rounded-full"
                  onClick={() => handleSubmit(undefined, prompt.text)}
                  disabled={isLoading}
                >
                  {prompt.icon}
                  <span className="ml-1.5">{prompt.text}</span>
                </Button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about interviews, algorithms, or your resume..."
              className="flex-1 rounded-full px-5 border-muted-foreground/20 focus-visible:ring-primary/50"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon" 
              aria-label="Send message"
              className="rounded-full shrink-0 shadow-sm"
              disabled={!input.trim() || isLoading}
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
            </Button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-muted-foreground">AI can make mistakes. Consider verifying important information.</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
