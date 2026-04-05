/**
 * Base Agent Interface
 *
 * All agents implement this interface for consistency
 */

export interface AgentResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  processingTimeMs: number;
}

export interface BaseAgent<TInput = any, TOutput = any> {
  name: string;
  execute(input: TInput): Promise<AgentResponse<TOutput>>;
}
