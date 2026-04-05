# Deployment Checklist for PromptForge AI

Use this checklist to ensure a smooth deployment of your PromptForge AI application.

---

## ✅ Pre-Deployment Checklist

### 1. Code Repository
- [x] Code committed to Git
- [x] All tests passing
- [x] Documentation complete
- [ ] Pushed to remote repository (GitHub/GitLab/Bitbucket)

### 2. Environment Setup
- [ ] Node.js 18+ installed on server
- [ ] PostgreSQL 14+ installed
- [ ] Database created
- [ ] Environment variables configured

### 3. API Keys & Secrets
- [ ] ANTHROPIC_API_KEY obtained from https://console.anthropic.com/
- [ ] DATABASE_URL configured
- [ ] Secrets stored securely (not in code)

### 4. Configuration Files
- [ ] `backend/.env` created from `.env.example`
- [ ] `frontend/.env` created from `.env.example`
- [ ] All required environment variables set

---

## 🗄️ Database Setup

```bash
# Create PostgreSQL database
createdb promptforge_ai

# Or via psql
psql -U postgres
CREATE DATABASE promptforge_ai;
CREATE USER promptforge WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE promptforge_ai TO promptforge;
\q

# Update backend/.env
DATABASE_URL="postgresql://promptforge:your_password@localhost:5432/promptforge_ai"
```

- [ ] Database created
- [ ] User created with permissions
- [ ] DATABASE_URL configured in .env

---

## 📦 Backend Deployment

```bash
cd backend

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Build for production
npm run build

# Start backend
npm run start:prod

# Or with PM2
pm2 start dist/main.js --name promptforge-backend
```

- [ ] Dependencies installed
- [ ] Prisma client generated
- [ ] Migrations run successfully
- [ ] Backend builds without errors
- [ ] Backend starts on port 3001
- [ ] Health check endpoint responds: http://localhost:3001/health

---

## 🎨 Frontend Deployment

```bash
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Start frontend
npm start

# Or with PM2
pm2 start npm --name promptforge-frontend -- start
```

- [ ] Dependencies installed
- [ ] Frontend builds without errors
- [ ] Frontend starts on port 3000
- [ ] Can access UI: http://localhost:3000

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
curl http://localhost:3001/health
```
Expected response:
```json
{
  "status": "ok",
  "timestamp": "...",
  "service": "promptforge-ai-backend",
  "version": "1.0.0"
}
```

### Frontend Tests
- [ ] Open http://localhost:3000
- [ ] UI loads correctly
- [ ] Theme toggle works
- [ ] Form accepts input

### Integration Test
- [ ] Enter test prompt: "Write a sorting function"
- [ ] Click "Improve Prompt"
- [ ] Verify processing indicators appear
- [ ] Verify results display:
  - Score comparison
  - Improved prompt
  - Variations
  - Explanation
- [ ] Test copy buttons
- [ ] Test dark mode

---

## 🔐 Security Checklist

- [ ] API keys stored in environment variables (not in code)
- [ ] .env files not committed to Git
- [ ] Rate limiting configured
- [ ] CORS configured for production domain
- [ ] HTTPS enabled (production)
- [ ] Database credentials secured
- [ ] Error messages don't expose sensitive info

---

## 🚀 Production Deployment

### Option 1: Traditional Server

1. **Server Setup**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install PostgreSQL
   sudo apt install -y postgresql postgresql-contrib
   
   # Install Nginx
   sudo apt install -y nginx
   
   # Install PM2
   sudo npm install -g pm2
   ```
   - [ ] All dependencies installed

2. **Deploy Backend**
   ```bash
   cd backend
   npm ci --only=production
   npm run prisma:generate
   npm run prisma:migrate
   npm run build
   pm2 start dist/main.js --name promptforge-backend
   pm2 save
   pm2 startup
   ```
   - [ ] Backend deployed
   - [ ] PM2 configured for auto-restart

3. **Deploy Frontend**
   ```bash
   cd frontend
   npm ci --only=production
   npm run build
   pm2 start npm --name promptforge-frontend -- start
   pm2 save
   ```
   - [ ] Frontend deployed

4. **Configure Nginx**
   - [ ] Nginx configuration created (see docs/DEPLOYMENT.md)
   - [ ] SSL certificate obtained (Let's Encrypt)
   - [ ] Domain pointed to server

### Option 2: Docker

```bash
docker-compose up -d
```
- [ ] Docker Compose file configured
- [ ] Containers running
- [ ] Database persistent volume configured

### Option 3: Cloud Platforms

**Backend (Railway/Render/Heroku)**
- [ ] Project connected to Git
- [ ] Environment variables set
- [ ] PostgreSQL addon added
- [ ] Build successful
- [ ] Deployed and running

**Frontend (Vercel/Netlify)**
- [ ] Repository connected
- [ ] Build command: `npm run build`
- [ ] Environment variables set
- [ ] Deployed successfully

---

## 📊 Monitoring

- [ ] Backend logs accessible
- [ ] Frontend logs accessible
- [ ] Database connection monitored
- [ ] API rate limits monitored
- [ ] Error tracking configured (optional: Sentry)

### PM2 Monitoring
```bash
pm2 status          # Check status
pm2 logs            # View logs
pm2 monit           # Live monitoring
```

---

## 🔄 Post-Deployment

1. **Verify Services**
   ```bash
   # Backend health
   curl https://api.yourdomain.com/health
   
   # Frontend
   curl https://yourdomain.com
   ```
   - [ ] Backend responds
   - [ ] Frontend loads

2. **Test Functionality**
   - [ ] Can submit prompts
   - [ ] Results return correctly
   - [ ] Database stores history
   - [ ] All agents working

3. **Performance**
   - [ ] Response times acceptable (<10s)
   - [ ] No memory leaks
   - [ ] Database queries optimized

---

## 📝 Documentation

- [ ] Update README with production URL
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Document backup procedures

---

## 🆘 Troubleshooting

### Backend won't start
```bash
# Check logs
pm2 logs promptforge-backend

# Check environment
cat .env | grep ANTHROPIC_API_KEY

# Check database
npm run prisma:studio
```

### Frontend won't load
```bash
# Check build
npm run build

# Check environment
echo $NEXT_PUBLIC_API_URL
```

### Database connection fails
```bash
# Test connection
psql $DATABASE_URL

# Check PostgreSQL status
sudo systemctl status postgresql
```

---

## 📞 Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Deployment Guide: `docs/DEPLOYMENT.md`

---

## ✅ Final Checklist

Before considering deployment complete:

- [ ] All services running
- [ ] Can successfully improve a prompt
- [ ] Monitoring in place
- [ ] Backups configured
- [ ] Documentation updated
- [ ] Team notified
- [ ] Domain configured
- [ ] SSL certificate valid

---

**Deployment Status:**

- Backend: ⏳ Pending
- Frontend: ⏳ Pending
- Database: ⏳ Pending
- Domain: ⏳ Pending

**Next Steps:**

1. Push code to Git repository
2. Obtain Claude API key
3. Set up production database
4. Deploy backend
5. Deploy frontend
6. Configure domain
7. Enable monitoring

---

**Good luck with your deployment! 🚀**
