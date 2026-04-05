/**
 * Prompt Module
 *
 * Encapsulates prompt-related functionality
 */

import { Module } from '@nestjs/common';
import { PromptController } from './prompt.controller';
import { PromptService } from './prompt.service';
import { AgentOrchestratorService } from '../../agents/agent-orchestrator.service';
import { ClaudeClientService } from '../../agents/claude-client.service';
import { IntentAnalyzerAgent } from '../../agents/intent-analyzer.agent';
import { PromptCriticAgent } from '../../agents/prompt-critic.agent';
import { PromptEnhancerAgent } from '../../agents/prompt-enhancer.agent';
import { VariationGeneratorAgent } from '../../agents/variation-generator.agent';
import { PromptScorerAgent } from '../../agents/prompt-scorer.agent';
import { ExplanationAgent } from '../../agents/explanation.agent';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PromptController],
  providers: [
    PromptService,
    AgentOrchestratorService,
    ClaudeClientService,
    IntentAnalyzerAgent,
    PromptCriticAgent,
    PromptEnhancerAgent,
    VariationGeneratorAgent,
    PromptScorerAgent,
    ExplanationAgent,
  ],
})
export class PromptModule {}
