/**
 * API Client for PromptForge AI
 */

import { PromptImprovementRequest, PromptImprovementResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function improvePrompt(
  prompt: string,
): Promise<PromptImprovementResponse> {
  try {
    const response = await fetch(`${API_URL}/api/prompt/improve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt } as PromptImprovementRequest),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new ApiError(
        error.error || 'Failed to improve prompt',
        response.status,
      );
    }

    const data: PromptImprovementResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network error: Failed to connect to server');
  }
}
