/**
 * Prompt Scorer Agent
 *
 * Scores prompts based on quality criteria
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  PROMPT_SCORER_SYSTEM_PROMPT,
  PROMPT_SCORER_USER_PROMPT,
} from '../prompts/prompt-scorer.prompt';

export interface ScoreBreakdown {
  clarity: number;
  specificity: number;
  structure: number;
  context: number;
  output_definition: number;
  bonus: number;
}

export interface PromptScore {
  score: number;
  breakdown: ScoreBreakdown;
  justification: string;
}

@Injectable()
export class PromptScorerAgent implements BaseAgent<string, PromptScore> {
  readonly name = 'PromptScorerAgent';
  private readonly logger = new Logger(PromptScorerAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(prompt: string): Promise<AgentResponse<PromptScore>> {
    const startTime = Date.now();

    try {
      this.logger.log('Scoring prompt...');

      const response = await this.claudeClient.executePrompt(
        PROMPT_SCORER_SYSTEM_PROMPT,
        PROMPT_SCORER_USER_PROMPT(prompt),
        {
          temperature: 0.2, // Very low temperature for consistent scoring
        },
      );

      const data = this.parseJsonResponse<PromptScore>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(`Prompt scoring completed in ${processingTimeMs}ms`);

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Prompt scoring failed', error);
      return {
        success: false,
        error: error.message,
        processingTimeMs: Date.now() - startTime,
      };
    }
  }

  private parseJsonResponse<T>(response: string): T {
    try {
      const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
      const jsonString = jsonMatch ? jsonMatch[1] : response;
      return JSON.parse(jsonString.trim());
    } catch (error) {
      throw new Error(`Failed to parse JSON response: ${error.message}`);
    }
  }
}
