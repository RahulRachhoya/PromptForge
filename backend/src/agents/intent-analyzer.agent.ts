/**
 * Intent Analyzer Agent
 *
 * Analyzes prompts to detect category and extract user intent
 */

import { Injectable, Logger } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';
import { ClaudeClientService } from './claude-client.service';
import {
  INTENT_ANALYZER_SYSTEM_PROMPT,
  INTENT_ANALYZER_USER_PROMPT,
} from '../prompts/intent-analyzer.prompt';

export interface IntentAnalysis {
  category: string;
  intent: string;
  missing_context: string[];
  confidence: number;
}

@Injectable()
export class IntentAnalyzerAgent implements BaseAgent<string, IntentAnalysis> {
  readonly name = 'IntentAnalyzerAgent';
  private readonly logger = new Logger(IntentAnalyzerAgent.name);

  constructor(private claudeClient: ClaudeClientService) {}

  async execute(prompt: string): Promise<AgentResponse<IntentAnalysis>> {
    const startTime = Date.now();

    try {
      this.logger.log('Analyzing prompt intent...');

      const response = await this.claudeClient.executePrompt(
        INTENT_ANALYZER_SYSTEM_PROMPT,
        INTENT_ANALYZER_USER_PROMPT(prompt),
        {
          temperature: 0.3, // Lower temperature for more consistent analysis
        },
      );

      // Parse JSON response
      const data = this.parseJsonResponse<IntentAnalysis>(response);

      const processingTimeMs = Date.now() - startTime;
      this.logger.log(`Intent analysis completed in ${processingTimeMs}ms`);

      return {
        success: true,
        data,
        processingTimeMs,
      };
    } catch (error) {
      this.logger.error('Intent analysis failed', error);
      return {
        success: false,
        error: error.message,
        processingTimeMs: Date.now() - startTime,
      };
    }
  }

  private parseJsonResponse<T>(response: string): T {
    try {
      // Try to extract JSON from markdown code blocks if present
      const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
      const jsonString = jsonMatch ? jsonMatch[1] : response;

      return JSON.parse(jsonString.trim());
    } catch (error) {
      throw new Error(`Failed to parse JSON response: ${error.message}`);
    }
  }
}
