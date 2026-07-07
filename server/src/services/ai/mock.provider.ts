import { IAIProvider, ChatMessage } from "./ai.provider";

export class MockAIProvider implements IAIProvider {
  async chat(messages: ChatMessage[]): Promise<string> {
    const lastUserMessage = messages.filter(m => m.role === "user").pop()?.content || "";
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return this.generateMockResponse(lastUserMessage);
  }

  async streamChat(messages: ChatMessage[], onChunk: (chunk: string) => void): Promise<void> {
    const lastUserMessage = messages.filter(m => m.role === "user").pop()?.content || "";
    const response = this.generateMockResponse(lastUserMessage);
    
    const words = response.split(" ");
    
    for (let i = 0; i < words.length; i++) {
      // Simulate typing delay
      await new Promise(resolve => setTimeout(resolve, 50));
      onChunk(words[i] + (i === words.length - 1 ? "" : " "));
    }
  }

  private generateMockResponse(query: string): string {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("resume") || lowerQuery.includes("cv")) {
      return "Here are a few quick tips for your resume:\n\n1. **Use Action Verbs**: Start your bullet points with verbs like 'Developed', 'Led', 'Optimized'.\n2. **Quantify Impact**: e.g., 'Improved performance by 20%'.\n3. **Keep it to one page**: Especially if you have less than 10 years of experience.";
    }
    
    if (lowerQuery.includes("system design")) {
      return "For System Design interviews, always follow this structure:\n\n1. **Requirements Gathering**: Ask clarifying questions.\n2. **High-Level Design**: Draw the core components.\n3. **Deep Dive**: Discuss databases, scaling, and bottlenecks.\n4. **Trade-offs**: Explain why you chose SQL over NoSQL, etc.";
    }

    if (lowerQuery.includes("react") || lowerQuery.includes("frontend")) {
      return "When preparing for Frontend interviews, focus on:\n\n- Component lifecycle and hooks (`useEffect`, `useState`, `useMemo`).\n- State management (Redux, Context API, Zustand).\n- Performance optimization (memoization, lazy loading).\n- Accessibility (a11y) and semantic HTML.";
    }

    return "That's a great question! As an AI assistant for InterviewHub, I can help you with:\n\n- Mock interview questions\n- Resume reviews\n- System design patterns\n- Behavioral interview prep (STAR method)\n\nWhat would you like to practice today?";
  }
}
