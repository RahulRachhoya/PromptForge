# Architecture Documentation

## System Overview

PromptForge AI is built on a multi-agent architecture where specialized AI agents work in parallel to analyze and improve prompts.

## High-Level Architecture

```
┌─────────────────┐
│   Frontend      │
│   (Next.js)     │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐
│   Backend API   │
│   (NestJS)      │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌─────────┐ ┌──────────────┐
│Database │ │ AI Agents    │
│(Postgres)│ │ Orchestrator │
└─────────┘ └──────┬───────┘
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
    ┌─────┐   ┌─────┐   ┌─────┐
    │Agent│   │Agent│   │Agent│
    │  1  │   │  2  │   │ ... │
    └─────┘   └─────┘   └─────┘
        │          │          │
        └──────────┴──────────┘
                   ▼
            Claude API
            (Anthropic)
```

## Component Architecture

### 1. Frontend Layer

**Technology:** Next.js 14 with App Router

**Responsibilities:**
- User interface rendering
- Form validation
- API communication
- State management
- Theme management (dark/light mode)

**Key Components:**
- `page.tsx` - Main application page
- `Button`, `Card`, `ScoreBadge` - Reusable UI components
- `ThemeToggle` - Dark mode toggle
- `LoadingSpinner` - Processing indicator

### 2. Backend API Layer

**Technology:** NestJS

**Responsibilities:**
- Request handling and validation
- Business logic coordination
- Database operations
- Error handling
- Rate limiting

**Modules:**
- **PromptModule** - Core prompt improvement logic
- **PrismaModule** - Database access layer
- **HealthModule** - Health check endpoints

### 3. Agent System Layer

**Technology:** Custom TypeScript with Claude API

**Responsibilities:**
- Agent orchestration
- Parallel execution management
- Claude API communication
- Response parsing and validation

**Components:**

#### Agent Orchestrator
The orchestrator coordinates all agents and manages execution flow:

**Phase 1: Parallel Analysis**
```typescript
Promise.all([
  intentAnalyzer.execute(prompt),
  promptCritic.execute(prompt),
  promptScorer.execute(prompt)
])
```

**Phase 2: Enhancement**
```typescript
promptEnhancer.execute({
  prompt,
  intent,
  weaknesses
})
```

**Phase 3: Parallel Post-Processing**
```typescript
Promise.all([
  variationGenerator.execute(enhancedPrompt),
  promptScorer.execute(enhancedPrompt)
])
```

**Phase 4: Explanation**
```typescript
explanationAgent.execute({
  original,
  enhanced,
  scores,
  weaknesses
})
```

#### Individual Agents

Each agent follows the `BaseAgent` interface:

```typescript
interface BaseAgent<TInput, TOutput> {
  name: string;
  execute(input: TInput): Promise<AgentResponse<TOutput>>;
}
```

**1. Intent Analyzer Agent**
- Input: Raw prompt string
- Output: Category, intent, missing context
- Temperature: 0.3 (low for consistency)

**2. Prompt Critic Agent**
- Input: Raw prompt string
- Output: Score, weaknesses, strengths
- Temperature: 0.3 (low for consistency)

**3. Prompt Enhancer Agent**
- Input: Prompt + intent + weaknesses
- Output: Enhanced prompt, improvements, techniques
- Temperature: 0.7 (higher for creativity)

**4. Variation Generator Agent**
- Input: Enhanced prompt + intent
- Output: 2-3 variations with descriptions
- Temperature: 0.8 (high for diversity)

**5. Prompt Scorer Agent**
- Input: Prompt string
- Output: Score with breakdown
- Temperature: 0.2 (very low for consistency)

**6. Explanation Agent**
- Input: Original + enhanced + scores + weaknesses
- Output: Summary, improvements, learning points
- Temperature: 0.5 (moderate)

### 4. Database Layer

**Technology:** PostgreSQL with Prisma ORM

**Schema:**

```prisma
model PromptHistory {
  id                String   @id @default(uuid())
  originalPrompt    String
  originalScore     Float
  improvedPrompt    String
  improvedScore     Float
  intent            String
  explanation       String
  variations        String[]
  processingTimeMs  Int
  agentResults      Json
  createdAt         DateTime @default(now())
}
```

## Data Flow

### Request Flow

1. **User Input**
   ```
   User → Frontend → Validation → API Request
   ```

2. **Backend Processing**
   ```
   API → Controller → Service → Orchestrator → Agents
   ```

3. **Agent Execution**
   ```
   Orchestrator → Parallel Agents → Claude API
   ```

4. **Response Assembly**
   ```
   Agent Results → Orchestrator → Service → Controller → API Response
   ```

5. **Frontend Update**
   ```
   API Response → Frontend State → UI Render
   ```

### Error Handling Flow

```
Error Occurrence
    ↓
Agent Try-Catch
    ↓
Service Error Handler
    ↓
Global Exception Filter
    ↓
HTTP Error Response
    ↓
Frontend Error Display
```

## Parallel Execution Strategy

### Why Parallel Execution?

1. **Performance**: Reduces total processing time by 60-70%
2. **Efficiency**: Maximizes API utilization
3. **Scalability**: Better resource utilization

### Parallelization Points

**Phase 1 (3 agents in parallel):**
- Intent analysis doesn't depend on critique
- Critique doesn't depend on intent
- Original scoring is independent

**Phase 3 (2 agents in parallel):**
- Variations don't affect scoring
- Scoring doesn't affect variations

### Sequential Dependencies

**Phase 2 must wait for Phase 1:**
- Enhancement needs intent and weaknesses

**Phase 4 must wait for all previous:**
- Explanation needs complete context

## Scalability Considerations

### Horizontal Scaling

- **Frontend**: CDN + multiple instances
- **Backend**: Load balancer + multiple instances
- **Database**: Read replicas for history queries

### Vertical Scaling

- **Agent Processing**: Can increase concurrent agents
- **Database**: Connection pooling
- **API**: Rate limiting per instance

### Performance Optimization

1. **Caching**
   - System prompts (static)
   - Common prompt patterns
   - Template responses

2. **Connection Pooling**
   - Database connections
   - HTTP keep-alive

3. **Async Processing**
   - Non-blocking I/O
   - Promise-based execution

## Security Architecture

### Authentication & Authorization

- API key validation for Claude API
- Rate limiting per IP/user
- Request validation

### Data Security

- Environment variables for secrets
- Prepared statements (Prisma)
- Input sanitization
- CORS configuration

### API Security

- HTTPS only in production
- Request size limits
- Timeout configuration
- Error message sanitization

## Monitoring & Observability

### Metrics to Track

- **Performance**
  - Agent execution time
  - Total request time
  - Database query time

- **Usage**
  - Requests per minute
  - Token usage
  - Error rates

- **Quality**
  - Average score improvement
  - Agent success rates
  - User satisfaction

### Logging

- Request/response logging
- Agent execution logging
- Error tracking with stack traces
- Performance metrics

## Future Enhancements

### Planned Improvements

1. **Streaming Responses**
   - Real-time agent output
   - Progressive result display

2. **Agent Plugins**
   - Custom agent registration
   - User-defined agents

3. **Advanced Caching**
   - Prompt similarity detection
   - Result caching

4. **Multi-Model Support**
   - Different Claude models
   - Model selection by task

5. **Batch Processing**
   - Multiple prompt improvement
   - Bulk operations API
