/**
 * Prompt Enhancer Agent
 *
 * Rewrites prompts using best practices
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  PROMPT_ENHANCER_SYSTEM_PROMPT,
  PROMPT_ENHANCER_USER_PROMPT,
} from '../prompts/prompt-enhancer.prompt';
import { PromptWeakness } from './prompt-critic.agent';

export interface EnhancedPromptResult {
  enhanced_prompt: string;
  improvements_made: string[];
  techniques_applied: string[];
}

export interface PromptEnhancerInput {
  prompt: string;
  intent: string;
  weaknesses: PromptWeakness[];
}

@Injectable()
export class PromptEnhancerAgent
  implements BaseAgent<PromptEnhancerInput, EnhancedPromptResult>
{
  readonly name = 'PromptEnhancerAgent';
  private readonly logger = new Logger(PromptEnhancerAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(
    input: PromptEnhancerInput,
  ): Promise<AgentResponse<EnhancedPromptResult>> {
    const startTime = Date.now();

    try {
      this.logger.log('Enhancing prompt...');

      const response = await this.claudeClient.executePrompt(
        PROMPT_ENHANCER_SYSTEM_PROMPT,
        PROMPT_ENHANCER_USER_PROMPT(input.prompt, input.intent, input.weaknesses),
        {
          temperature: 0.7, // Higher temperature for creative enhancement
          maxTokens: 4096,
        },
      );

      const data = this.parseJsonResponse<EnhancedPromptResult>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(`Prompt enhancement completed in ${processingTimeMs}ms`);

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Prompt enhancement failed', error);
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
