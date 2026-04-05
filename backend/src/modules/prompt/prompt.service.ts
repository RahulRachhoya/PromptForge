/**
 * Prompt Service
 *
 * Business logic for prompt improvement
 */

import { Injectable, Logger } from '@nestjs/common';
import { AgentOrchestratorService } from '../../agents/agent-orchestrator.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PromptService {
  private readonly logger = new Logger(PromptService.name);

  constructor(
    private orchestrator: AgentOrchestratorService,
    private prisma: PrismaService,
  ) {}

  async improvePrompt(prompt: string) {
    this.logger.log('Processing prompt improvement request');

    // Run the agent orchestration
    const result = await this.orchestrator.improvePrompt(prompt);

    // Save to database
    try {
      await this.prisma.promptHistory.create({
        data: {
          originalPrompt: prompt,
          originalScore: result.original_score,
          improvedPrompt: result.improved_prompt,
          improvedScore: result.improved_score,
          intent: result.category,
          explanation: result.explanation,
          variations: result.variations,
          processingTimeMs: result.processing_time_ms,
          agentResults: result.agent_results as any,
        },
      });

      this.logger.log('Prompt improvement saved to database');
    } catch (error) {
      this.logger.error('Failed to save to database', error);
      // Don't fail the request if database save fails
    }

    // Return formatted response
    return {
      original_score: result.original_score,
      improved_score: result.improved_score,
      improved_prompt: result.improved_prompt,
      variations: result.variations,
      explanation: result.explanation,
      intent: result.intent,
      category: result.category,
      processing_time_ms: result.processing_time_ms,
    };
  }
}
