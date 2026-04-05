/**
 * Loading Spinner Component
 */

import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = 'Processing...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-12">
      <div className="relative">
        {/* Outer spinning ring */}
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600 dark:border-gray-700 dark:border-t-primary-400" />

        {/* Inner pulse circle */}
        <div className="absolute inset-0 m-auto h-8 w-8 animate-pulse rounded-full bg-primary-600/20 dark:bg-primary-400/20" />
      </div>

      <div className="space-y-2 text-center">
        <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
          {message}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Running AI agents in parallel...
        </p>
      </div>

      {/* Agent processing indicators */}
      <div className="flex gap-2">
        {['Intent', 'Critic', 'Enhancer', 'Variations', 'Scorer', 'Explainer'].map(
          (agent, index) => (
            <div
              key={agent}
              className="h-2 w-2 animate-pulse rounded-full bg-primary-600 dark:bg-primary-400"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            />
          ),
        )}
      </div>
    </div>
  );
}
