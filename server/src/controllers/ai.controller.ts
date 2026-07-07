import { Request, Response } from "express";
import { AIFactory } from "../services/ai/ai.factory";
import { ChatMessage } from "../services/ai/ai.provider";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class AIController {
  private provider = AIFactory.getProvider();

  async chat(req: Request, res: Response): Promise<void> {
    const { messages } = req.body as { messages: ChatMessage[] };
    
    if (!messages || !Array.isArray(messages)) {
      res.status(HttpStatus.BAD_REQUEST).json(new ApiResponse(HttpStatus.BAD_REQUEST, "Messages array is required", null));
      return;
    }

    const response = await this.provider.chat(messages);
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Success", { message: response }));
  }

  async streamChat(req: Request, res: Response): Promise<void> {
    const { messages } = req.body as { messages: ChatMessage[] };
    
    if (!messages || !Array.isArray(messages)) {
      res.status(HttpStatus.BAD_REQUEST).json(new ApiResponse(HttpStatus.BAD_REQUEST, "Messages array is required", null));
      return;
    }

    // Set headers for Server-Sent Events (SSE)
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    
    try {
      await this.provider.streamChat(messages, (chunk) => {
        // Send chunk using SSE format
        res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
      });
      
      // Send [DONE] signal
      res.write(`data: [DONE]\n\n`);
    } catch (error) {
      console.error("AI Stream Error:", error);
      res.write(`data: ${JSON.stringify({ error: "Failed to generate response" })}\n\n`);
    } finally {
      res.end();
    }
  }
}

export const aiController = new AIController();
