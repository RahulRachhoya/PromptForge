# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Domain name (for production)
- SSL certificate
- Claude API key (Anthropic)

---

## Local Development

### Quick Start

```bash
# Backend
cd backend
npm install
cp .env.example .env
# Configure .env
npm run prisma:generate
npm run prisma:migrate
npm run start:dev

# Frontend
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## Production Deployment

### Option 1: Traditional VPS Deployment

#### 1. Server Setup (Ubuntu 22.04)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

#### 2. Database Setup

```bash
# Create database
sudo -u postgres psql
CREATE DATABASE promptforge_ai;
CREATE USER promptforge WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE promptforge_ai TO promptforge;
\q
```

#### 3. Backend Deployment

```bash
# Clone repository
git clone <your-repo>
cd promptforge_ai/backend

# Install dependencies
npm ci --only=production

# Configure environment
cp .env.example .env
nano .env
# Set production values

# Build
npm run build

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Start with PM2
pm2 start dist/main.js --name promptforge-backend
pm2 save
pm2 startup
```

#### 4. Frontend Deployment

```bash
cd ../frontend

# Install dependencies
npm ci --only=production

# Configure environment
cp .env.example .env
nano .env
# Set NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Build
npm run build

# Start with PM2
pm2 start npm --name promptforge-frontend -- start
pm2 save
```

#### 5. Nginx Configuration

```nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable configuration
sudo ln -s /etc/nginx/sites-available/promptforge /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 6. SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificates
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

---

### Option 2: Docker Deployment

#### 1. Backend Dockerfile

```dockerfile
# backend/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Generate Prisma client
RUN npm run prisma:generate

# Build
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

# Copy from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./

EXPOSE 3001

CMD ["npm", "run", "start:prod"]
```

#### 2. Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
```

#### 3. Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  database:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: promptforge_ai
      POSTGRES_USER: promptforge
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    restart: unless-stopped

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    environment:
      NODE_ENV: production
      PORT: 3001
      DATABASE_URL: postgresql://promptforge:${DB_PASSWORD}@database:5432/promptforge_ai
      ANTHROPIC_API_KEY: ${ANTHROPIC_API_KEY}
      FRONTEND_URL: https://yourdomain.com
    ports:
      - "3001:3001"
    depends_on:
      - database
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    environment:
      NEXT_PUBLIC_API_URL: https://api.yourdomain.com
    ports:
      - "3000:3000"
    depends_on:
      - backend
    restart: unless-stopped

volumes:
  postgres_data:
```

```bash
# Deploy with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

### Option 3: Vercel + Railway Deployment

#### 1. Deploy Backend to Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
cd backend
railway init

# Add PostgreSQL
railway add postgres

# Deploy
railway up
```

Set environment variables in Railway dashboard:
- `ANTHROPIC_API_KEY`
- `FRONTEND_URL`
- `NODE_ENV=production`

#### 2. Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Set environment variable
vercel env add NEXT_PUBLIC_API_URL
```

---

## Environment Configuration

### Production Environment Variables

**Backend:**
```env
NODE_ENV=production
PORT=3001
ANTHROPIC_API_KEY=sk-ant-xxx
DATABASE_URL=postgresql://user:pass@host:5432/db
THROTTLE_TTL=60
THROTTLE_LIMIT=20
FRONTEND_URL=https://yourdomain.com
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

---

## Database Migrations

### Production Migration Process

```bash
# Backup database first
pg_dump -U promptforge -d promptforge_ai > backup.sql

# Run migrations
npm run prisma:migrate deploy

# Verify
npm run prisma:studio
```

---

## Monitoring & Logging

### 1. PM2 Monitoring

```bash
# View logs
pm2 logs promptforge-backend
pm2 logs promptforge-frontend

# Monitor
pm2 monit

# Restart
pm2 restart all
```

### 2. Application Monitoring

Consider integrating:
- **Sentry** - Error tracking
- **Datadog** - Performance monitoring
- **New Relic** - APM
- **LogRocket** - Session replay

### 3. Database Monitoring

```bash
# Check connections
sudo -u postgres psql -c "SELECT count(*) FROM pg_stat_activity;"

# Check database size
sudo -u postgres psql -c "SELECT pg_size_pretty(pg_database_size('promptforge_ai'));"
```

---

## Backup Strategy

### Database Backups

```bash
# Daily backup script
#!/bin/bash
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
pg_dump -U promptforge -d promptforge_ai > /backups/db_$TIMESTAMP.sql
find /backups -type f -mtime +7 -delete  # Keep 7 days
```

### Automated Backups

```bash
# Add to crontab
crontab -e

# Daily backup at 2 AM
0 2 * * * /path/to/backup-script.sh
```

---

## Scaling

### Horizontal Scaling

1. **Load Balancer**: Nginx/HAProxy
2. **Multiple Backend Instances**: PM2 cluster mode
3. **Database Read Replicas**: PostgreSQL replication

```bash
# PM2 Cluster Mode
pm2 start dist/main.js -i max --name promptforge-backend
```

### Vertical Scaling

- Increase server resources (CPU/RAM)
- Database optimization
- Connection pooling

---

## Performance Optimization

### 1. Backend Optimization

- Enable gzip compression
- Implement caching (Redis)
- Database indexing
- Query optimization

### 2. Frontend Optimization

- Enable Next.js image optimization
- Code splitting
- CDN for static assets
- Service worker caching

### 3. Database Optimization

```sql
-- Add indexes
CREATE INDEX idx_prompt_history_created_at ON prompt_history(created_at);
CREATE INDEX idx_prompt_history_user_id ON prompt_history(user_id);

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM prompt_history WHERE user_id = 'xxx';
```

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database password strong
- [ ] Rate limiting configured
- [ ] CORS properly set
- [ ] API keys rotated regularly
- [ ] Firewall configured
- [ ] Database backups automated
- [ ] Error messages sanitized
- [ ] Security headers configured

---

## Troubleshooting

### Common Issues

**1. Database Connection Failed**
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection
psql -U promptforge -d promptforge_ai -h localhost
```

**2. Backend Not Starting**
```bash
# Check logs
pm2 logs promptforge-backend

# Check port
sudo netstat -tulpn | grep 3001
```

**3. Frontend Build Fails**
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

---

## Rollback Plan

### Quick Rollback

```bash
# PM2 rollback
pm2 stop all
git checkout <previous-commit>
npm install
npm run build
pm2 restart all

# Database rollback
psql -U promptforge -d promptforge_ai < backup.sql
```

---

## Support & Maintenance

### Regular Maintenance Tasks

- [ ] Weekly: Review logs for errors
- [ ] Weekly: Check disk space
- [ ] Monthly: Update dependencies
- [ ] Monthly: Review security patches
- [ ] Quarterly: Load testing
- [ ] Quarterly: Backup restoration test
