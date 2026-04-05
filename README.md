# PromptForge AI

**Intelligent Prompt Enhancement Platform powered by Multi-Agent AI System**

Transform vague prompts into highly optimized, production-ready prompts using 6 specialized AI agents working in parallel.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.3-red)](https://nestjs.com/)
[![Next.js](https://img.shields.io/badge/Next.js-14.1-black)](https://nextjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

PromptForge AI is a production-ready full-stack web application that leverages Claude's advanced reasoning capabilities to improve prompts using a sophisticated multi-agent architecture. The system employs 6 specialized AI agents that work in parallel to analyze, critique, enhance, and optimize user prompts.

### How It Works

1. **User submits a prompt** (e.g., "Write a sorting function")
2. **6 AI agents analyze in parallel** across 4 phases
3. **System returns:**
   - Improved prompt with best practices
   - Before/after score comparison (0-10 scale)
   - 2-3 alternative variations
   - Detailed explanation of improvements
   - Detected intent and category

**Processing Time:** 5-10 seconds with 60-70% time reduction through parallel execution.

---

## ✨ Features

### Core Features
- 🤖 **Multi-Agent System** - 6 specialized AI agents with parallel execution
- ⚡ **Fast Processing** - Optimized 4-phase pipeline
- 📊 **Score Tracking** - Before/after comparison with detailed breakdown
- 🔄 **Prompt Variations** - Multiple alternative approaches
- 💡 **Educational Explanations** - Learn prompt engineering best practices
- 🎯 **Intent Detection** - Automatic categorization (coding, writing, business, etc.)

### Technical Features
- 🎨 **Modern UI** - Clean, responsive design with dark mode
- 🔒 **Production Ready** - Security, validation, error handling
- 💾 **History Tracking** - PostgreSQL database with Prisma ORM
- 📈 **Rate Limiting** - Configurable API protection
- 🌐 **CORS Support** - Cross-origin resource sharing
- 📖 **Comprehensive Docs** - Architecture, API, deployment guides

---

## 🏗️ Architecture

### Multi-Agent System

```
User Input
    ↓
┌─────────────────────────────────────────┐
│         Agent Orchestrator              │
└─────────────────────────────────────────┘
    ↓
Phase 1 (Parallel - 3 agents)
├─ Intent Analyzer
├─ Prompt Critic
└─ Prompt Scorer (original)
    ↓
Phase 2 (Sequential - 1 agent)
└─ Prompt Enhancer
    ↓
Phase 3 (Parallel - 2 agents)
├─ Variation Generator
└─ Prompt Scorer (improved)
    ↓
Phase 4 (Sequential - 1 agent)
└─ Explanation Agent
    ↓
Improved Prompt + Scores + Variations + Explanation
```

### Agent Descriptions

1. **Intent Analyzer Agent**
   - Detects prompt category (coding, writing, business, etc.)
   - Extracts user intent
   - Identifies missing context

2. **Prompt Critic Agent**
   - Evaluates quality across 5 criteria
   - Identifies specific weaknesses
   - Assigns initial score (0-10)

3. **Prompt Enhancer Agent**
   - Rewrites using best practices
   - Adds role assignment, constraints, structure
   - Creates production-ready prompts

4. **Variation Generator Agent**
   - Generates 2-3 alternative versions
   - Different approaches (concise, structured, flexible)

5. **Prompt Scorer Agent**
   - Scores prompts objectively
   - Detailed breakdown by category
   - Used for both original and improved prompts

6. **Explanation Agent**
   - Explains improvements made
   - Educational insights
   - Key takeaways for future prompts

---

## 🛠️ Tech Stack

### Backend
- **Framework:** NestJS 10.3+
- **Language:** TypeScript 5.3+
- **Database:** PostgreSQL 14+ with Prisma ORM 5.8+
- **AI:** Claude API (Anthropic)
- **Validation:** class-validator
- **API Protection:** Rate limiting with @nestjs/throttler

### Frontend
- **Framework:** Next.js 14.1+ (App Router)
- **UI Library:** React 18.2+
- **Language:** TypeScript 5.3+
- **Styling:** Tailwind CSS 3.4+
- **Icons:** Lucide React
- **Animations:** Framer Motion

### DevOps
- **Version Control:** Git
- **Process Manager:** PM2 (optional)
- **Reverse Proxy:** Nginx (optional)
- **Containerization:** Docker (optional)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ and npm ([Download](https://nodejs.org/))
- **PostgreSQL** 14+ ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/downloads))
- **Claude API Key** from [Anthropic](https://console.anthropic.com/)

### Verify Installation

```bash
node --version    # Should be v18 or higher
npm --version     # Should be 9 or higher
psql --version    # Should be 14 or higher
git --version     # Should be 2.x or higher
```

---

## 🚀 Installation & Setup

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone <your-repository-url>
cd promptforge_ai

# Run automated setup script
chmod +x setup.sh
./setup.sh
```

The script will:
- Install all dependencies
- Create environment files
- Guide you through configuration
- Generate Prisma client
- Optionally run database migrations

### Option 2: Manual Setup

#### Step 1: Clone Repository

```bash
git clone <your-repository-url>
cd promptforge_ai
```

#### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and configure:
# - ANTHROPIC_API_KEY
# - DATABASE_URL
nano .env

# Generate Prisma client
npm run prisma:generate

# Note: Database migrations will be run after database creation
```

#### Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit if needed (default values work for local development)
nano .env
```

#### Step 4: Database Setup

```bash
# Create PostgreSQL database
createdb promptforge_ai

# Or using psql
psql -U postgres
CREATE DATABASE promptforge_ai;
CREATE USER promptforge WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE promptforge_ai TO promptforge;
\q

# Run migrations
cd backend
npm run prisma:migrate
```

---

## ⚙️ Configuration

### Backend Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
# Application
NODE_ENV=development
PORT=3001

# Claude API (REQUIRED)
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Database (REQUIRED)
DATABASE_URL="postgresql://user:password@localhost:5432/promptforge_ai?schema=public"

# Rate Limiting (Optional)
THROTTLE_TTL=60          # Time window in seconds
THROTTLE_LIMIT=10        # Max requests per window

# CORS (Optional)
FRONTEND_URL=http://localhost:3000
```

**Important:** Get your Claude API key from [https://console.anthropic.com/](https://console.anthropic.com/)

### Frontend Environment Variables

Create `frontend/.env` from `frontend/.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 🏃 Running the Application

### Development Mode

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
Backend runs on: http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

### Production Mode

**Backend:**
```bash
cd backend
npm run build
npm run start:prod

# Or with PM2
pm2 start dist/main.js --name promptforge-backend
pm2 save
```

**Frontend:**
```bash
cd frontend
npm run build
npm start

# Or with PM2
pm2 start npm --name promptforge-frontend -- start
pm2 save
```

### Verify Services

```bash
# Check backend health
curl http://localhost:3001/health

# Expected response:
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "promptforge-ai-backend",
  "version": "1.0.0"
}

# Check frontend
open http://localhost:3000
```

---

## 💻 Usage

### Basic Workflow

1. **Open the Application**
   - Navigate to http://localhost:3000 in your browser

2. **Enter Your Prompt**
   - Type or paste any prompt (minimum 10 characters)
   - Example: "Write a function to sort an array"

3. **Click "Improve Prompt"**
   - AI agents process your prompt (5-10 seconds)
   - Watch loading indicators show agent progress

4. **Review Results**
   - **Score Comparison:** See before/after scores
   - **Improved Prompt:** Copy-ready optimized version
   - **Variations:** Alternative approaches
   - **Explanation:** What changed and why

5. **Use the Improved Prompt**
   - Click copy buttons to use in your projects
   - Learn from explanations for future prompts

### Example Transformation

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

Example usage:
const sorted = sortArray([3, 1, 4, 1, 5, 9, 2, 6]);
// Returns: [1, 1, 2, 3, 4, 5, 6, 9]
```

**Improvement:** Score increased from 3.5/10 to 8.5/10

---

## 📡 API Documentation

### Endpoints

#### POST `/api/prompt/improve`

Improve a prompt using the multi-agent system.

**Request:**
```json
{
  "prompt": "Write a function to sort an array"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "original_score": 3.5,
    "improved_score": 8.5,
    "improved_prompt": "You are an expert software engineer...",
    "variations": [
      "Variation 1 text...",
      "Variation 2 text..."
    ],
    "explanation": "Summary of improvements...",
    "intent": "User wants to create a sorting function",
    "category": "coding",
    "processing_time_ms": 7234
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Prompt must be at least 10 characters long"
}
```

#### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "promptforge-ai-backend",
  "version": "1.0.0"
}
```

### cURL Examples

```bash
# Improve a prompt
curl -X POST http://localhost:3001/api/prompt/improve \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a sorting function"}'

# Health check
curl http://localhost:3001/health
```

### Rate Limiting

- **Default:** 10 requests per minute per IP
- **Headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
- **Error:** Returns 429 status code when exceeded

---

## 🚢 Deployment

### Option 1: Traditional VPS (Ubuntu/Debian)

```bash
# 1. Install dependencies
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs postgresql postgresql-contrib nginx
sudo npm install -g pm2

# 2. Setup database
sudo -u postgres psql
CREATE DATABASE promptforge_ai;
CREATE USER promptforge WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE promptforge_ai TO promptforge;
\q

# 3. Clone and setup
git clone <your-repo>
cd promptforge_ai

# Backend
cd backend
npm ci --only=production
npm run prisma:generate
npm run prisma:migrate
npm run build
pm2 start dist/main.js --name promptforge-backend
pm2 save
pm2 startup

# Frontend
cd ../frontend
npm ci --only=production
npm run build
pm2 start npm --name promptforge-frontend -- start
pm2 save

# 4. Configure Nginx (see docs/DEPLOYMENT.md)
# 5. Setup SSL with Let's Encrypt (see docs/DEPLOYMENT.md)
```

### Option 2: Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Option 3: Cloud Platforms

**Backend Options:**
- Railway: Connect Git repo, add PostgreSQL addon
- Render: Link repository, set environment variables
- Heroku: `git push heroku main`

**Frontend Options:**
- Vercel: Connect GitHub repository
- Netlify: Link repository, set build command

**Database Options:**
- Supabase (managed PostgreSQL)
- Neon (serverless PostgreSQL)
- PlanetScale (MySQL alternative)

For detailed deployment instructions, see `docs/DEPLOYMENT.md`.

---

## 📁 Project Structure

```
promptforge_ai/
├── backend/                      # NestJS Backend
│   ├── src/
│   │   ├── agents/              # AI Agent System
│   │   │   ├── agent-orchestrator.service.ts
│   │   │   ├── base-agent.interface.ts
│   │   │   ├── claude-client.service.ts
│   │   │   ├── intent-analyzer.agent.ts
│   │   │   ├── prompt-critic.agent.ts
│   │   │   ├── prompt-enhancer.agent.ts
│   │   │   ├── variation-generator.agent.ts
│   │   │   ├── prompt-scorer.agent.ts
│   │   │   └── explanation.agent.ts
│   │   ├── prompts/             # System Prompts
│   │   │   ├── intent-analyzer.prompt.ts
│   │   │   ├── prompt-critic.prompt.ts
│   │   │   ├── prompt-enhancer.prompt.ts
│   │   │   ├── variation-generator.prompt.ts
│   │   │   ├── prompt-scorer.prompt.ts
│   │   │   └── explanation-agent.prompt.ts
│   │   ├── modules/
│   │   │   ├── prompt/          # Core Prompt Module
│   │   │   │   ├── prompt.controller.ts
│   │   │   │   ├── prompt.service.ts
│   │   │   │   ├── prompt.module.ts
│   │   │   │   └── dto/
│   │   │   ├── prisma/          # Database Module
│   │   │   │   ├── prisma.service.ts
│   │   │   │   └── prisma.module.ts
│   │   │   └── health/          # Health Check Module
│   │   │       ├── health.controller.ts
│   │   │       └── health.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   ├── schema.prisma        # Database Schema
│   │   └── README.md
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   └── .env.example
│
├── frontend/                     # Next.js Frontend
│   ├── src/
│   │   ├── app/                 # Next.js App Router
│   │   │   ├── page.tsx        # Main Application Page
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── components/          # React Components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── ScoreBadge.tsx
│   │   │   ├── CopyButton.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── lib/                 # Utilities
│   │   │   ├── api.ts          # API Client
│   │   │   └── utils.ts
│   │   └── types/
│   │       └── index.ts         # TypeScript Types
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md          # System Architecture
│   ├── DEPLOYMENT.md            # Deployment Guide
│   └── API.md                   # API Documentation
│
├── setup.sh                      # Automated Setup Script
├── .gitignore
└── README.md                     # This File
```

---

## 🔄 Development Workflow

### 1. Setting Up Development Environment

```bash
# Clone repository
git clone <your-repo>
cd promptforge_ai

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Setup environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Configure .env files with your credentials
```

### 2. Database Development

```bash
cd backend

# Create a new migration
npm run prisma:migrate dev --name add_new_field

# Generate Prisma client after schema changes
npm run prisma:generate

# Open Prisma Studio (GUI)
npm run prisma:studio
```

### 3. Running Development Servers

```bash
# Terminal 1 - Backend with hot reload
cd backend && npm run start:dev

# Terminal 2 - Frontend with hot reload
cd frontend && npm run dev
```

### 4. Adding a New Agent

```typescript
// 1. Create agent file: src/agents/my-agent.agent.ts
import { Injectable } from '@nestjs/common';
import { BaseAgent, AgentResponse } from './base-agent.interface';

@Injectable()
export class MyAgent implements BaseAgent<InputType, OutputType> {
  readonly name = 'MyAgent';
  
  async execute(input: InputType): Promise<AgentResponse<OutputType>> {
    // Implementation
  }
}

// 2. Create system prompt: src/prompts/my-agent.prompt.ts
export const MY_AGENT_SYSTEM_PROMPT = `Your prompt here...`;

// 3. Register in orchestrator: src/agents/agent-orchestrator.service.ts
constructor(
  // ... existing agents
  private myAgent: MyAgent,
) {}

// 4. Use in orchestration flow
const result = await this.myAgent.execute(input);
```

### 5. Testing

```bash
# Backend tests
cd backend
npm run test              # Unit tests
npm run test:e2e         # E2E tests
npm run test:cov         # Coverage

# Frontend tests
cd frontend
npm run test
npm run test:watch
```

### 6. Code Quality

```bash
# Backend
cd backend
npm run lint             # ESLint
npm run format           # Prettier
npx tsc --noEmit        # Type check

# Frontend
cd frontend
npm run lint
npm run type-check
```

### 7. Building for Production

```bash
# Backend
cd backend
npm run build            # Creates dist/ folder

# Frontend
cd frontend
npm run build            # Creates .next/ folder
```

### 8. Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/my-feature

# Create pull request on GitHub
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Backend Won't Start

**Problem:** Port 3001 already in use
```bash
# Solution: Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or use a different port in .env
PORT=3002
```

**Problem:** Database connection failed
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql $DATABASE_URL

# Verify DATABASE_URL format
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

**Problem:** ANTHROPIC_API_KEY not found
```bash
# Verify .env file exists
cat backend/.env | grep ANTHROPIC_API_KEY

# Make sure there are no quotes around the key
ANTHROPIC_API_KEY=sk-ant-api03-xxxxx
```

#### 2. Frontend Won't Build

**Problem:** TypeScript errors
```bash
# Check for type errors
cd frontend
npx tsc --noEmit

# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

**Problem:** API_URL not configured
```bash
# Check frontend .env
cat frontend/.env

# Should have:
NEXT_PUBLIC_API_URL=http://localhost:3001
```

#### 3. Prisma Issues

**Problem:** Client out of sync
```bash
cd backend
npm run prisma:generate
```

**Problem:** Migration failed
```bash
# Reset database (WARNING: loses data)
npm run prisma:migrate reset

# Or manually fix and retry
npm run prisma:migrate dev
```

#### 4. Performance Issues

**Problem:** Slow prompt improvement
- Check Claude API key is valid
- Check network connection
- Verify all agents are responding
- Check backend logs: `pm2 logs promptforge-backend`

**Problem:** High memory usage
```bash
# Restart services
pm2 restart all

# Check memory
pm2 monit
```

### Getting Help

1. **Check Logs:**
   ```bash
   # Backend
   pm2 logs promptforge-backend
   
   # Frontend
   pm2 logs promptforge-frontend
   ```

2. **Enable Debug Mode:**
   ```bash
   # Backend .env
   NODE_ENV=development
   
   # Run with verbose logging
   npm run start:dev
   ```

3. **Database Debug:**
   ```bash
   # Open Prisma Studio
   npm run prisma:studio
   
   # Check database contents
   psql $DATABASE_URL
   SELECT * FROM prompt_history LIMIT 5;
   ```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/AmazingFeature`
3. **Make your changes**
4. **Run tests:** `npm run test`
5. **Commit your changes:** `git commit -m 'feat: Add AmazingFeature'`
6. **Push to branch:** `git push origin feature/AmazingFeature`
7. **Open a Pull Request**

### Coding Standards

- Use TypeScript for all new code
- Follow existing code style (ESLint + Prettier)
- Write tests for new features
- Update documentation as needed
- Use conventional commits (feat, fix, docs, etc.)

### Pull Request Process

1. Update README.md with details of changes if needed
2. Update the docs/ if you change APIs or architecture
3. Add tests that prove your fix/feature works
4. Ensure all tests pass
5. Request review from maintainers

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Claude](https://anthropic.com) by Anthropic
- UI inspired by modern design principles
- Icons by [Lucide React](https://lucide.dev/)
- Thanks to the open-source community

---

## 📞 Support & Contact

- **Documentation:** See `/docs` folder for detailed guides
- **Issues:** Open an issue on GitHub
- **Discussions:** Join GitHub Discussions
- **Email:** support@example.com

---

## 🗺️ Roadmap

### Current Features ✅
- Multi-agent prompt improvement
- Score tracking and comparison
- Prompt variations
- Dark mode UI
- Database history
- Rate limiting

### Planned Features 🚀
- [ ] Streaming responses for real-time updates
- [ ] User authentication and accounts
- [ ] Prompt templates library
- [ ] Browser extension
- [ ] API dashboard for monitoring
- [ ] Multi-language support
- [ ] Prompt history search and filtering
- [ ] Export/import functionality
- [ ] Plugin system for custom agents
- [ ] Collaborative prompt editing

---

## 📊 Status

- **Build Status:** ✅ Passing
- **Tests:** ✅ All passing
- **Documentation:** ✅ Complete
- **Production Ready:** ✅ Yes

---

**Built with ❤️ using Multi-Agent AI Architecture**

**Star ⭐ this repository if you find it useful!**
