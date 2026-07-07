import { IAIProvider } from "./ai.provider";
import { MockAIProvider } from "./mock.provider";

export class AIFactory {
  static getProvider(): IAIProvider {
    // In a real app, we would check process.env.AI_PROVIDER 
    // to decide whether to return GeminiProvider, OpenAIProvider, or MockProvider.
    // For now, we use MockProvider to avoid requiring API keys during development.
    return new MockAIProvider();
  }
}
