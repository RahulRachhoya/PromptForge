# Contributing to PromptForge AI

Thank you for considering contributing to PromptForge AI! This document provides guidelines and instructions for contributing.

---

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

---

## How Can I Contribute?

### Reporting Bugs

**Before submitting a bug report:**
- Check existing issues to avoid duplicates
- Verify you're using the latest version
- Collect relevant information (logs, screenshots, etc.)

**Submit a bug report:**
1. Use the bug report template
2. Include clear title and description
3. Provide steps to reproduce
4. Include expected vs actual behavior
5. Add relevant logs or screenshots

### Suggesting Enhancements

**Before suggesting:**
- Check if it's already planned (roadmap)
- Ensure it aligns with project goals

**Submit an enhancement:**
1. Use the feature request template
2. Explain the use case clearly
3. Describe the proposed solution
4. Provide examples if applicable

### Pull Requests

**Before creating a PR:**
1. Fork the repository
2. Create a feature branch
3. Follow coding standards
4. Add tests if applicable
5. Update documentation

**PR Guidelines:**
- Clear, descriptive title
- Reference related issues
- Describe changes made
- Include screenshots for UI changes
- Ensure all tests pass

---

## Development Setup

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Git
- Claude API key

### Initial Setup

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/promptforge-ai.git
cd promptforge-ai

# Backend setup
cd backend
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm run prisma:generate
npm run prisma:migrate

# Frontend setup
cd ../frontend
npm install
cp .env.example .env

# Run both
# Terminal 1
cd backend && npm run start:dev

# Terminal 2
cd frontend && npm run dev
```

---

## Coding Standards

### TypeScript Style Guide

```typescript
// Use meaningful names
const improvedPrompt = enhancePrompt(originalPrompt);

// Use type annotations
function calculateScore(prompt: string): number {
  // ...
}

// Use interfaces for objects
interface PromptResult {
  score: number;
  improved: string;
}

// Async/await over promises
async function fetchData() {
  const result = await api.call();
  return result;
}
```

### File Naming

- **Components**: PascalCase (e.g., `Button.tsx`)
- **Services**: kebab-case (e.g., `claude-client.service.ts`)
- **Types**: PascalCase (e.g., `PromptTypes.ts`)
- **Utils**: camelCase (e.g., `formatScore.ts`)

### Code Organization

```
src/
├── agents/           # AI agents
├── components/       # UI components
├── services/         # Business logic
├── types/           # Type definitions
├── utils/           # Utility functions
└── config/          # Configuration
```

---

## Testing

### Backend Tests

```bash
cd backend

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm run test

# Watch mode
npm run test:watch
```

### Writing Tests

```typescript
// Unit test example
describe('PromptScorerAgent', () => {
  it('should score a prompt correctly', async () => {
    const agent = new PromptScorerAgent(mockClaudeClient);
    const result = await agent.execute('test prompt');
    
    expect(result.success).toBe(true);
    expect(result.data.score).toBeGreaterThan(0);
  });
});
```

---

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Maintenance

**Examples:**
```
feat(agents): add streaming support for responses

fix(api): resolve rate limiting issue

docs(readme): update installation instructions
```

### Conventional Commits

We follow [Conventional Commits](https://www.conventionalcommits.org/).

---

## Pull Request Process

1. **Update Documentation**
   - Update README if needed
   - Add JSDoc comments
   - Update API docs

2. **Add Tests**
   - Unit tests for new features
   - Integration tests if applicable
   - Ensure coverage doesn't decrease

3. **Run Linters**
   ```bash
   npm run lint
   npm run format
   ```

4. **Create PR**
   - Use the PR template
   - Link related issues
   - Request review from maintainers

5. **Address Feedback**
   - Respond to all comments
   - Make requested changes
   - Re-request review

6. **Merge**
   - Maintainers will merge when approved
   - Delete branch after merge

---

## Development Workflow

### Branch Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation

### Creating a Feature Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
```

### Making Changes

```bash
# Make changes
git add .
git commit -m "feat(scope): description"
git push origin feature/your-feature-name
```

### Keeping Branch Updated

```bash
git checkout develop
git pull origin develop
git checkout feature/your-feature-name
git rebase develop
```

---

## Agent Development

### Creating a New Agent

1. **Create Agent Class**
   ```typescript
   // src/agents/my-agent.agent.ts
   import { Injectable } from '@nestjs/common';
   import { BaseAgent, AgentResponse } from './base-agent.interface';
   
   @Injectable()
   export class MyAgent implements BaseAgent<MyInput, MyOutput> {
     readonly name = 'MyAgent';
     
     async execute(input: MyInput): Promise<AgentResponse<MyOutput>> {
       // Implementation
     }
   }
   ```

2. **Create System Prompt**
   ```typescript
   // src/prompts/my-agent.prompt.ts
   export const MY_AGENT_SYSTEM_PROMPT = `
   You are an expert...
   `;
   ```

3. **Register in Orchestrator**
   ```typescript
   // src/agents/agent-orchestrator.service.ts
   constructor(
     // ... existing agents
     private myAgent: MyAgent,
   ) {}
   ```

4. **Add Tests**
   ```typescript
   // src/agents/my-agent.agent.spec.ts
   describe('MyAgent', () => {
     // Tests
   });
   ```

---

## Documentation

### Code Documentation

Use JSDoc comments:

```typescript
/**
 * Improves a prompt using the multi-agent system.
 * 
 * @param prompt - The original prompt to improve
 * @returns Promise with improvement results
 * @throws {ApiError} If the API request fails
 * 
 * @example
 * ```typescript
 * const result = await improvePrompt('Write a function');
 * console.log(result.improved_prompt);
 * ```
 */
async function improvePrompt(prompt: string): Promise<PromptResult> {
  // ...
}
```

### API Documentation

Update `docs/API.md` for any API changes.

### README Updates

Keep the main README current with:
- New features
- Breaking changes
- Configuration updates

---

## Performance Guidelines

1. **Use Parallel Execution**
   - Identify independent operations
   - Use Promise.all() for parallel calls

2. **Optimize Database Queries**
   - Use proper indexes
   - Avoid N+1 queries
   - Use select only needed fields

3. **Cache When Possible**
   - System prompts
   - Static data
   - Common responses

4. **Handle Errors Gracefully**
   - Try/catch blocks
   - Meaningful error messages
   - Proper error propagation

---

## Security Considerations

1. **Never Commit Secrets**
   - Use environment variables
   - Add to .gitignore
   - Use .env.example for templates

2. **Validate All Input**
   - Use class-validator
   - Sanitize user input
   - Validate types

3. **Rate Limiting**
   - Implement on all public endpoints
   - Use appropriate limits
   - Provide clear error messages

4. **SQL Injection Prevention**
   - Use Prisma ORM
   - Never use raw SQL with user input
   - Validate all inputs

---

## Getting Help

- **Documentation**: Read the docs in `/docs`
- **Issues**: Search existing issues
- **Discussions**: GitHub Discussions
- **Contact**: maintainers@promptforge-ai.example.com

---

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Acknowledged in documentation

Thank you for contributing! 🎉
