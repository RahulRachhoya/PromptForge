/**
 * Explanation Agent
 *
 * Explains what improvements were made and why
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  EXPLANATION_AGENT_SYSTEM_PROMPT,
  EXPLANATION_AGENT_USER_PROMPT,
} from '../prompts/explanation-agent.prompt';
import { PromptWeakness } from './prompt-critic.agent';

export interface ImprovementDetail {
  change: string;
  benefit: string;
  example?: string;
}

export interface ExplanationResult {
  summary: string;
  key_improvements: ImprovementDetail[];
  learning_points: string[];
}

export interface ExplanationInput {
  originalPrompt: string;
  enhancedPrompt: string;
  originalScore: number;
  improvedScore: number;
  weaknesses: PromptWeakness[];
}

@Injectable()
export class ExplanationAgent
  implements BaseAgent<ExplanationInput, ExplanationResult>
{
  readonly name = 'ExplanationAgent';
  private readonly logger = new Logger(ExplanationAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(
    input: ExplanationInput,
  ): Promise<AgentResponse<ExplanationResult>> {
    const startTime = Date.now();

    try {
      this.logger.log('Generating explanation...');

      const response = await this.claudeClient.executePrompt(
        EXPLANATION_AGENT_SYSTEM_PROMPT,
        EXPLANATION_AGENT_USER_PROMPT(
          input.originalPrompt,
          input.enhancedPrompt,
          input.originalScore,
          input.improvedScore,
          input.weaknesses,
        ),
        {
          temperature: 0.5,
          maxTokens: 2048,
        },
      );

      const data = this.parseJsonResponse<ExplanationResult>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(`Explanation generation completed in ${processingTimeMs}ms`);

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Explanation generation failed', error);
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
