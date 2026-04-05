/**
 * Variation Generator Agent
 *
 * Generates alternative prompt variations
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  VARIATION_GENERATOR_SYSTEM_PROMPT,
  VARIATION_GENERATOR_USER_PROMPT,
} from '../prompts/variation-generator.prompt';

export interface PromptVariation {
  type: string;
  prompt: string;
  description: string;
}

export interface VariationResult {
  variations: PromptVariation[];
}

export interface VariationGeneratorInput {
  enhancedPrompt: string;
  intent: string;
}

@Injectable()
export class VariationGeneratorAgent
  implements BaseAgent<VariationGeneratorInput, VariationResult>
{
  readonly name = 'VariationGeneratorAgent';
  private readonly logger = new Logger(VariationGeneratorAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(
    input: VariationGeneratorInput,
  ): Promise<AgentResponse<VariationResult>> {
    const startTime = Date.now();

    try {
      this.logger.log('Generating prompt variations...');

      const response = await this.claudeClient.executePrompt(
        VARIATION_GENERATOR_SYSTEM_PROMPT,
        VARIATION_GENERATOR_USER_PROMPT(input.enhancedPrompt, input.intent),
        {
          temperature: 0.8, // Higher temperature for diverse variations
          maxTokens: 4096,
        },
      );

      const data = this.parseJsonResponse<VariationResult>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(
        `Prompt variation generation completed in ${processingTimeMs}ms`,
      );

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Variation generation failed', error);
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
