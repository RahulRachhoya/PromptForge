import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PromptForge AI - Intelligent Prompt Enhancement',
  description: 'Transform your prompts into highly optimized versions using advanced AI agents',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
