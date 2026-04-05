/**
 * Claude Client Service
 *
 * Centralized service for interacting with Claude API
 */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';

@Injectable()
export class ClaudeClientService {
  private readonly logger = new Logger(ClaudeClientService.name);
  private readonly client: Anthropic;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('ANTHROPIC_API_KEY');

    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY is not configured');
    }

    this.client = new Anthropic({
      apiKey,
    });
  }

  /**
   * Execute a prompt with Claude
   */
  async executePrompt(
    systemPrompt: string,
    userPrompt: string,
    options: {
      model?: string;
      maxTokens?: number;
      temperature?: number;
    } = {},
  ): Promise<string> {
    const startTime = Date.now();

    try {
      const response = await this.client.messages.create({
        model: options.model || 'claude-sonnet-4-6',
        max_tokens: options.maxTokens || 4096,
        temperature: options.temperature || 0.7,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      });

      const duration = Date.now() - startTime;
      this.logger.log(
        `Claude API call completed in ${duration}ms (${response.usage.input_tokens} input tokens, ${response.usage.output_tokens} output tokens)`,
      );

      // Extract text content from response
      const textContent = response.content.find((block) => block.type === 'text');
      if (!textContent || textContent.type !== 'text') {
        throw new Error('No text content in Claude response');
      }

      return textContent.text;
    } catch (error) {
      this.logger.error('Claude API error', error);
      throw error;
    }
  }

  /**
   * Execute multiple prompts in parallel
   */
  async executeParallel(
    requests: Array<{
      systemPrompt: string;
      userPrompt: string;
      options?: {
        model?: string;
        maxTokens?: number;
        temperature?: number;
      };
    }>,
  ): Promise<string[]> {
    const promises = requests.map((req) =>
      this.executePrompt(req.systemPrompt, req.userPrompt, req.options),
    );

    return Promise.all(promises);
  }
}
