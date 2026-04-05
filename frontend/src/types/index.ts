/**
 * Type definitions for PromptForge AI
 */

export interface PromptImprovementRequest {
  prompt: string;
}

export interface PromptImprovementResponse {
  success: boolean;
  data?: {
    original_score: number;
    improved_score: number;
    improved_prompt: string;
    variations: string[];
    explanation: string;
    intent: string;
    category: string;
    processing_time_ms: number;
  };
  error?: string;
}
