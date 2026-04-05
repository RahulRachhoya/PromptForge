/**
 * Prompt Critic Agent
 *
 * Identifies weaknesses and scores the original prompt
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  PROMPT_CRITIC_SYSTEM_PROMPT,
  PROMPT_CRITIC_USER_PROMPT,
} from '../prompts/prompt-critic.prompt';

export interface PromptWeakness {
  category: string;
  issue: string;
  impact: string;
}

export interface PromptCritique {
  score: number;
  weaknesses: PromptWeakness[];
  critical_issues: string[];
  strengths: string[];
}

@Injectable()
export class PromptCriticAgent implements BaseAgent<string, PromptCritique> {
  readonly name = 'PromptCriticAgent';
  private readonly logger = new Logger(PromptCriticAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(prompt: string): Promise<AgentResponse<PromptCritique>> {
    const startTime = Date.now();

    try {
      this.logger.log('Critiquing prompt...');

      const response = await this.claudeClient.executePrompt(
        PROMPT_CRITIC_SYSTEM_PROMPT,
        PROMPT_CRITIC_USER_PROMPT(prompt),
        {
          temperature: 0.3,
        },
      );

      const data = this.parseJsonResponse<PromptCritique>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(`Prompt critique completed in ${processingTimeMs}ms`);

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Prompt critique failed', error);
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
