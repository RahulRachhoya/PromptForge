/**
 * Main Page Component
 */

'use client';

import React, { useState } from 'react';
import { Sparkles, TrendingUp, Lightbulb, Zap } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { ScoreBadge } from '@/components/ScoreBadge';
import { CopyButton } from '@/components/CopyButton';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { improvePrompt } from '@/lib/api';
import { formatProcessingTime } from '@/lib/utils';
import type { PromptImprovementResponse } from '@/types';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PromptImprovementResponse['data'] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    if (prompt.length < 10) {
      setError('Prompt must be at least 10 characters long');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await improvePrompt(prompt);

      if (response.success && response.data) {
        setResult(response.data);
      } else {
        setError(response.error || 'Failed to improve prompt');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPrompt('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-gradient-to-br from-primary-600 to-purple-600 p-2">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                PromptForge AI
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Intelligent Prompt Enhancement Platform
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <h2 className="mb-3 text-4xl font-bold text-gray-900 dark:text-white">
            Transform Your Prompts with AI
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Our multi-agent system analyzes, enhances, and optimizes your prompts using
            parallel AI processing for the best results.
          </p>
        </div>

        {/* Input Section */}
        <Card className="mb-8">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Enter Your Prompt</CardTitle>
              <CardDescription>
                Paste your prompt below and let our AI agents improve it
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: Write a function to sort an array..."
                className="min-h-[150px] w-full rounded-lg border border-gray-300 bg-white p-4 text-gray-900 placeholder-gray-500 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                disabled={isLoading}
              />

              {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Improve Prompt
                </Button>
                {result && (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                )}
              </div>
            </CardContent>
          </form>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card>
            <LoadingSpinner message="Analyzing and enhancing your prompt..." />
          </Card>
        )}

        {/* Results Section */}
        {result && !isLoading && (
          <div className="space-y-6">
            {/* Score Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-primary-600" />
                  Score Improvement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-around">
                  <div className="text-center">
                    <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                      Original
                    </p>
                    <ScoreBadge score={result.original_score} size="lg" />
                  </div>
                  <div className="text-3xl text-gray-400">→</div>
                  <div className="text-center">
                    <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                      Improved
                    </p>
                    <ScoreBadge score={result.improved_score} size="lg" />
                  </div>
                  <div className="text-center">
                    <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                      Improvement
                    </p>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      +{(result.improved_score - result.original_score).toFixed(1)}
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                  Processed in {formatProcessingTime(result.processing_time_ms)}
                </div>
              </CardContent>
            </Card>

            {/* Improved Prompt */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-6 w-6 text-primary-600" />
                      Improved Prompt
                    </CardTitle>
                    <CardDescription>
                      Category: {result.category} | Intent: {result.intent}
                    </CardDescription>
                  </div>
                  <CopyButton text={result.improved_prompt} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-900 dark:text-gray-100">
                    {result.improved_prompt}
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Explanation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-primary-600" />
                  What Changed & Why
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-gray max-w-none dark:prose-invert">
                  <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                    {result.explanation}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Variations */}
            {result.variations && result.variations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Alternative Variations</CardTitle>
                  <CardDescription>
                    Different approaches to achieve the same goal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.variations.map((variation, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          Variation {index + 1}
                        </h4>
                        <CopyButton text={variation} />
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 dark:text-gray-300">
                        {variation}
                      </pre>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            PromptForge AI © 2024 | Powered by Multi-Agent AI System with Claude
          </p>
        </div>
      </footer>
    </div>
  );
}
