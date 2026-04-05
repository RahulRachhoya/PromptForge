# PromptForge AI

> **Intelligent Prompt Enhancement Platform** powered by Multi-Agent AI System

Transform vague prompts into highly optimized, production-ready prompts using advanced AI agents running in parallel.

---

## 🎯 Overview

PromptForge AI is a full-stack web application that leverages Claude's advanced reasoning and parallel agent capabilities to analyze, critique, enhance, and optimize user prompts. The system employs 6 specialized AI agents working in parallel to deliver comprehensive prompt improvements.

### Key Features

- 🤖 **Multi-Agent Architecture** - 6 specialized AI agents with parallel execution
- ⚡ **Lightning Fast** - Optimized parallel processing for sub-10 second results
- 📊 **Detailed Scoring** - Before/after scores with breakdown analysis
- 🔄 **Multiple Variations** - 2-3 alternative prompt approaches
- 💡 **Educational Explanations** - Learn prompt engineering best practices
- 🎨 **Modern UI** - Clean, responsive interface with dark mode
- 💾 **History Tracking** - PostgreSQL database for prompt history
- 🔒 **Production Ready** - Error handling, validation, rate limiting

---

## 🏗️ Architecture

### Tech Stack

**Backend:**
- NestJS (Node.js framework)
- Claude API (Anthropic)
- Prisma ORM
- PostgreSQL
- TypeScript

**Frontend:**
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- TypeScript

### Agent System

The application uses 6 specialized agents orchestrated for parallel execution:

1. **Intent Analyzer Agent**
   - Detects prompt category (coding, writing, business, etc.)
   - Extracts user intent and identifies missing context

2. **Prompt Critic Agent**
   - Evaluates prompt quality across 5 criteria
   - Identifies specific weaknesses and issues
   - Assigns initial score (0-10)

3. **Prompt Enhancer Agent**
   - Rewrites prompt using best practices
   - Applies role assignment, constraints, and structure
   - Creates production-ready prompts

4. **Variation Generator Agent**
   - Generates 2-3 alternative prompt versions
   - Different approaches (concise, structured, flexible)

5. **Prompt Scorer Agent**
   - Scores both original and enhanced prompts
   - Detailed breakdown by category
   - Objective, consistent evaluation

6. **Explanation Agent**
   - Explains what changed and why
   - Educational insights on improvements
   - Key takeaways for future prompts

### Execution Flow

```
Phase 1 (Parallel): Intent Analysis + Critique + Original Score
         ↓
Phase 2: Enhancement (uses Phase 1 results)
         ↓
Phase 3 (Parallel): Variations + Improved Score
         ↓
Phase 4: Explanation (uses all previous results)
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL 14+
- Claude API key (Anthropic)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd promptforge_ai
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install

   # Configure environment
   cp .env.example .env
   # Edit .env and add:
   # - ANTHROPIC_API_KEY
   # - DATABASE_URL

   # Generate Prisma client
   npm run prisma:generate

   # Run database migrations
   npm run prisma:migrate

   # Start backend
   npm run start:dev
   ```

   Backend runs on: `http://localhost:3001`

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install

   # Configure environment
   cp .env.example .env
   # Edit .env if needed (default: http://localhost:3001)

   # Start frontend
   npm run dev
   ```

   Frontend runs on: `http://localhost:3000`

4. **Access the Application**
   
   Open browser: `http://localhost:3000`

---

## 📖 Usage Guide

### Basic Usage

1. **Enter Your Prompt**
   - Paste any prompt (minimum 10 characters)
   - Can be coding, writing, business, or any category

2. **Click "Improve Prompt"**
   - AI agents process in parallel (5-10 seconds)
   - Real-time loading indicators show progress

3. **Review Results**
   - **Score Improvement**: Before/after comparison
   - **Enhanced Prompt**: Copy-ready optimized version
   - **Explanation**: What changed and why
   - **Variations**: Alternative approaches

4. **Copy and Use**
   - Click copy buttons to use improved prompts
   - Apply learnings to future prompts

### Example

**Original Prompt:**
```
Write a function to sort an array
```

**Improved Prompt:**
```
You are an expert software engineer specializing in algorithm optimization.

Task: Create a production-ready JavaScript function that sorts an array of numbers.

Requirements:
- Use an efficient sorting algorithm (O(n log n) time complexity)
- Handle edge cases: empty arrays, single elements, duplicates
- Include comprehensive error handling for invalid inputs
- Add JSDoc documentation with examples

Output Format:
- Complete, well-documented function
- Unit test examples
- Time/space complexity analysis

Quality Standards:
- Production-ready code
- Clear variable names
- Optimized for performance
```

---

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=development
PORT=3001
ANTHROPIC_API_KEY=your_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/promptforge_ai
THROTTLE_TTL=60
THROTTLE_LIMIT=10
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Rate Limiting

- Default: 10 requests per minute per IP
- Configure in `backend/.env`: `THROTTLE_LIMIT` and `THROTTLE_TTL`

---

## 📁 Project Structure

```
promptforge_ai/
├── backend/
│   ├── src/
│   │   ├── agents/              # AI agent implementations
│   │   │   ├── base-agent.interface.ts
│   │   │   ├── claude-client.service.ts
│   │   │   ├── intent-analyzer.agent.ts
│   │   │   ├── prompt-critic.agent.ts
│   │   │   ├── prompt-enhancer.agent.ts
│   │   │   ├── variation-generator.agent.ts
│   │   │   ├── prompt-scorer.agent.ts
│   │   │   ├── explanation.agent.ts
│   │   │   └── agent-orchestrator.service.ts
│   │   ├── prompts/             # System prompts for agents
│   │   ├── modules/
│   │   │   ├── prompt/          # Prompt API module
│   │   │   ├── prisma/          # Database module
│   │   │   └── health/          # Health check
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx         # Main application page
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── ScoreBadge.tsx
│   │   │   ├── CopyButton.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── lib/
│   │   │   ├── api.ts           # API client
│   │   │   └── utils.ts
│   │   └── types/
│   │       └── index.ts
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
├── docs/
└── README.md
```

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:cov          # Coverage report
```

### Frontend Tests
```bash
cd frontend
npm run test
```

---

## 🚢 Deployment

### Production Build

**Backend:**
```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

### Docker Deployment

```dockerfile
# Example Dockerfile for backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "start:prod"]
```

### Environment Setup

For production:
1. Set `NODE_ENV=production`
2. Use production database
3. Configure proper CORS origins
4. Enable HTTPS
5. Set up monitoring and logging

---

## 🔐 Security

- ✅ Input validation with class-validator
- ✅ Rate limiting (10 req/min default)
- ✅ CORS configuration
- ✅ Environment variable security
- ✅ SQL injection prevention (Prisma)
- ✅ XSS protection (React escaping)

---

## 📊 API Documentation

### POST `/api/prompt/improve`

Improve a prompt using the multi-agent system.

**Request:**
```json
{
  "prompt": "string (10-5000 characters)"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "original_score": 3.5,
    "improved_score": 8.5,
    "improved_prompt": "Enhanced prompt text...",
    "variations": ["variation 1", "variation 2"],
    "explanation": "Explanation text...",
    "intent": "User wants to...",
    "category": "coding",
    "processing_time_ms": 7234
  }
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## 🤝 Contributing

Contributions welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📝 License

MIT License - see LICENSE file for details

---

## 🙏 Acknowledgments

- Built with [Claude](https://anthropic.com) by Anthropic
- UI components inspired by shadcn/ui
- Icons by Lucide React

---

## 📧 Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Email: support@promptforge-ai.example.com

---

## 🗺️ Roadmap

- [ ] Streaming response support
- [ ] User authentication
- [ ] Prompt templates library
- [ ] Browser extension
- [ ] API rate limiting dashboard
- [ ] Multi-language support
- [ ] Prompt history search
- [ ] Export/import functionality
- [ ] Plugin system for custom agents

---

**Built with ❤️ using Multi-Agent AI Architecture**
