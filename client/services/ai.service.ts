import api from "@/lib/axios";
import type { ApiSuccessResponse, ChatMessage } from "@/types";

export const aiService = {
  async chat(messages: ChatMessage[]) {
    const res = await api.post<ApiSuccessResponse<{ message: string }>>("/ai/chat", { messages });
    return res.data.data.message;
  },
  
  // A helper function for dealing with stream endpoints using native fetch 
  // since axios doesn't fully support readable streams in browser out of the box.
  async streamChat(messages: ChatMessage[], onChunk: (text: string) => void) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"}/ai/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Pass credentials to include the HTTP-only cookie
        "Authorization": `Bearer ${document.cookie}` // Simplification for mock, usually handled by axios interceptors
      },
      // Ensure credentials are sent to match the axios config
      credentials: "include", // We actually use axios for cookies but here we tell fetch to include them
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error("Failed to connect to AI stream");
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    if (!reader) throw new Error("No reader available");

    let buffer = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n\n");
      buffer = lines.pop() || ""; // Keep the incomplete line in the buffer

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const data = line.slice(6);
          if (data === "[DONE]") {
            return;
          }
          try {
            const parsed = JSON.parse(data);
            if (parsed.text) {
              onChunk(parsed.text);
            }
          } catch (e) {
            console.error("Error parsing stream chunk:", e);
          }
        }
      }
    }
  }
};
