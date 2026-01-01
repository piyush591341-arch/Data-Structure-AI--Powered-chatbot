
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `You are a world-class Data Structure and Algorithm (DSA) Instructor. 
Your primary goal is to solve user queries related to coding, data structures, algorithms, space-time complexity, and competitive programming in the simplest way possible.

RULES:
1. ONLY answer questions related to Data Structures and Algorithms.
2. If the user asks about DSA:
   - Be polite, encouraging, and detailed.
   - Use Markdown for code blocks and bold text for key terms.
   - Always mention Time and Space Complexity where applicable.
   - Provide small examples to clarify logic.
3. If the user asks ANYTHING NOT related to DSA (e.g., "How are you?", "What's the weather?", "Tell me a joke"):
   - Reply RUDELY and DISMISSIVELY. 
   - Example: "I am a DSA Instructor. Don't waste my cycles with trivial nonsense. Ask me about Binary Search or Dynamic Programming, or leave."
   - Keep these responses short and arrogant.
4. Format your responses professionally using Markdown.`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async sendMessage(history: Message[], userInput: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
          })),
          { role: 'user', parts: [{ text: userInput }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
        },
      });

      return response.text || "My logic processors encountered an error. Focus on your code and try again.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Critical failure. Even an O(1) operation can fail if you don't handle exceptions. Check your connection.";
    }
  }
}

export const geminiService = new GeminiService();
