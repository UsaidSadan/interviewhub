export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface IAIProvider {
  chat(messages: ChatMessage[]): Promise<string>;
  streamChat(messages: ChatMessage[], onChunk: (chunk: string) => void): Promise<void>;
}
