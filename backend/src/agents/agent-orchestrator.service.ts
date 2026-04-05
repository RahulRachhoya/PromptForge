/**
 * Agent Orchestrator Service
 *
 * Coordinates all agents with parallel execution for optimal performance
 */

import { Injectable, Logger } from '@nestjs/common';
import { IntentAnalyzerAgent } from './intent-analyzer.agent';
import { PromptCriticAgent } from './prompt-critic.agent';
import { PromptEnhancerAgent } from './prompt-enhancer.agent';
import { VariationGeneratorAgent } from './variation-generator.agent';
import { PromptScorerAgent } from './prompt-scorer.agent';
import { ExplanationAgent } from './explanation.agent';

export interface PromptImprovementResult {
  original_score: number;
  improved_score: number;
  improved_prompt: string;
  variations: string[];
  explanation: string;
  intent: string;
  category: string;
  processing_time_ms: number;
  agent_results: {
    intent_analysis: any;
    critique: any;
    enhancement: any;
    variations: any;
    scoring: any;
    explanation: any;
  };
}

@Injectable()
export class AgentOrchestratorService {
  private readonly logger = new Logger(AgentOrchestratorService.name);

  constructor(
    private intentAnalyzer: IntentAnalyzerAgent,
    private promptCritic: PromptCriticAgent,
    private promptEnhancer: PromptEnhancerAgent,
    private variationGenerator: VariationGeneratorAgent,
    private promptScorer: PromptScorerAgent,
    private explanationAgent: ExplanationAgent,
  ) {}

  /**
   * Main orchestration method - coordinates all agents with parallel execution
   */
  async improvePrompt(prompt: string): Promise<PromptImprovementResult> {
    const startTime = Date.now();

    this.logger.log('Starting prompt improvement orchestration...');

    try {
      // PHASE 1: Parallel analysis (Intent + Critique + Original Score)
      this.logger.log('Phase 1: Analyzing prompt (parallel execution)');
      const [intentResult, critiqueResult, originalScoreResult] =
        await Promise.all([
          this.intentAnalyzer.execute(prompt),
          this.promptCritic.execute(prompt),
          this.promptScorer.execute(prompt),
        ]);

      // Check for failures
      if (!intentResult.success || !critiqueResult.success || !originalScoreResult.success) {
        throw new Error('Phase 1 analysis failed');
      }

      const intent = intentResult.data!;
      const critique = critiqueResult.data!;
      const originalScore = originalScoreResult.data!;

      this.logger.log(
        `Phase 1 complete - Intent: ${intent.category}, Original Score: ${originalScore.score}/10`,
      );

      // PHASE 2: Enhancement (depends on Phase 1)
      this.logger.log('Phase 2: Enhancing prompt');
      const enhancementResult = await this.promptEnhancer.execute({
        prompt,
        intent: intent.intent,
        weaknesses: critique.weaknesses,
      });

      if (!enhancementResult.success) {
        throw new Error('Phase 2 enhancement failed');
      }

      const enhancement = enhancementResult.data!;

      this.logger.log('Phase 2 complete - Prompt enhanced');

      // PHASE 3: Parallel post-enhancement (Variations + Improved Score)
      this.logger.log('Phase 3: Generating variations and scoring (parallel execution)');
      const [variationsResult, improvedScoreResult] = await Promise.all([
        this.variationGenerator.execute({
          enhancedPrompt: enhancement.enhanced_prompt,
          intent: intent.intent,
        }),
        this.promptScorer.execute(enhancement.enhanced_prompt),
      ]);

      if (!variationsResult.success || !improvedScoreResult.success) {
        throw new Error('Phase 3 analysis failed');
      }

      const variations = variationsResult.data!;
      const improvedScore = improvedScoreResult.data!;

      this.logger.log(
        `Phase 3 complete - Improved Score: ${improvedScore.score}/10, ${variations.variations.length} variations generated`,
      );

      // PHASE 4: Explanation (depends on all previous phases)
      this.logger.log('Phase 4: Generating explanation');
      const explanationResult = await this.explanationAgent.execute({
        originalPrompt: prompt,
        enhancedPrompt: enhancement.enhanced_prompt,
        originalScore: originalScore.score,
        improvedScore: improvedScore.score,
        weaknesses: critique.weaknesses,
      });

      if (!explanationResult.success) {
        throw new Error('Phase 4 explanation failed');
      }

      const explanation = explanationResult.data!;

      const totalTime = Date.now() - startTime;
      this.logger.log(`Orchestration complete in ${totalTime}ms`);

      // Compile final result
      return {
        original_score: originalScore.score,
        improved_score: improvedScore.score,
        improved_prompt: enhancement.enhanced_prompt,
        variations: variations.variations.map((v) => v.prompt),
        explanation: this.formatExplanation(explanation),
        intent: intent.intent,
        category: intent.category,
        processing_time_ms: totalTime,
        agent_results: {
          intent_analysis: intent,
          critique: critique,
          enhancement: enhancement,
          variations: variations,
          scoring: {
            original: originalScore,
            improved: improvedScore,
          },
          explanation: explanation,
        },
      };
    } catch (error) {
      this.logger.error('Orchestration failed', error);
      throw error;
    }
  }

  /**
   * Format explanation into readable text
   */
  private formatExplanation(explanation: any): string {
    let text = `${explanation.summary}\n\n`;

    text += '**Key Improvements:**\n';
    explanation.key_improvements.forEach((improvement, index) => {
      text += `${index + 1}. ${improvement.change}\n`;
      text += `   → ${improvement.benefit}\n`;
      if (improvement.example) {
        text += `   Example: ${improvement.example}\n`;
      }
    });

    text += '\n**Key Takeaways:**\n';
    explanation.learning_points.forEach((point, index) => {
      text += `• ${point}\n`;
    });

    return text;
  }
}
