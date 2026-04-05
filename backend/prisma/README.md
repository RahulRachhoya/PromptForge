# Database Setup

## Prerequisites

- PostgreSQL 14+ installed and running
- Database created: `promptforge_ai`

## Setup Steps

1. **Update .env file**
   ```bash
   cp .env.example .env
   # Edit .env and update DATABASE_URL with your PostgreSQL credentials
   ```

2. **Generate Prisma Client**
   ```bash
   npm run prisma:generate
   ```

3. **Run migrations**
   ```bash
   npm run prisma:migrate
   ```

4. **View database (optional)**
   ```bash
   npm run prisma:studio
   ```

## Database Schema

### PromptHistory
- Stores all prompt improvement requests and results
- Tracks original vs improved prompts and scores
- Stores agent processing data

### ApiUsage
- Tracks API usage metrics
- Monitors token usage and response times
