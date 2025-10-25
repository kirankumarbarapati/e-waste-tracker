# e-Track Deployment Guide

This guide provides step-by-step instructions for deploying the e-Track application to production.

## Overview

The e-Track application consists of:
- **Frontend**: React application (deploy to Vercel/Netlify)
- **Backend**: Express.js API with SQLite database (deploy to Render/Fly.io/Cyclic.sh)

## Prerequisites

- GitHub repository with your code
- Accounts on deployment platforms:
  - Frontend: [Vercel](https://vercel.com) or [Netlify](https://netlify.com)
  - Backend: [Render](https://render.com), [Fly.io](https://fly.io), or [Cyclic.sh](https://cyclic.sh)

## Backend Deployment

### Option 1: Render (Recommended for SQLite)

1. **Create Render Account**
   - Go to [render.com](https://render.com) and sign up
   - Connect your GitHub account

2. **Deploy Backend**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Name**: `e-track-backend`
     - **Root Directory**: `backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free tier is sufficient

3. **Environment Variables**
   - In Render dashboard, go to your service → Environment
   - Add: `PORT=10000` (Render assigns this automatically, but good to set)

4. **Database Persistence**
   - Render's free tier includes persistent disk storage
   - The SQLite database file (`etrack.db`) will persist across deployments

### Option 2: Fly.io

1. **Install Fly CLI**
   ```bash
   # Windows (PowerShell)
   iwr https://fly.io/install.ps1 -useb | iex
   ```

2. **Create Fly App**
   ```bash
   cd backend
   fly launch
   ```

3. **Deploy**
   ```bash
   fly deploy
   ```

### Option 3: Cyclic.sh

1. **Connect GitHub**
   - Go to [cyclic.sh](https://cyclic.sh)
   - Connect your GitHub repository

2. **Configure Deployment**
   - Select the `backend` folder as the root directory
   - Cyclic will automatically detect it's a Node.js app

3. **Environment Variables**
   - Set `PORT=3000` (Cyclic uses port 3000 by default)

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com) and sign up
   - Connect your GitHub account

2. **Deploy Frontend**
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Create React App
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`

3. **Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add: `REACT_APP_API_URL=https://your-backend-url.com/api`
   - Replace `your-backend-url.com` with your actual backend URL

4. **Redeploy**
   - After adding environment variables, trigger a new deployment

### Option 2: Netlify

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com) and sign up
   - Connect your GitHub account

2. **Deploy Frontend**
   - Click "New site from Git"
   - Select your repository
   - Configure:
     - **Base directory**: `frontend`
     - **Build command**: `npm run build`
     - **Publish directory**: `frontend/build`

3. **Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add: `REACT_APP_API_URL=https://your-backend-url.com/api`

4. **Redeploy**
   - Trigger a new deployment after adding environment variables

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
```

### Frontend (Environment Variables in deployment platform)
```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

## Testing Deployment

1. **Test Backend**
   - Visit your backend URL (e.g., `https://your-app.onrender.com`)
   - Should see: `{"message":"e-Track Backend Running!"}`

2. **Test Frontend**
   - Visit your frontend URL
   - Try registering a new user
   - Try submitting e-waste
   - Check if data persists (leaderboard, submissions)

## Database Considerations

### SQLite in Production
- **Pros**: Simple, no external dependencies, works well for small to medium applications
- **Cons**: Not suitable for high-concurrency applications, limited scalability
- **For Hackathon**: Perfect choice - simple and effective

### Database Persistence
- **Render**: Persistent disk storage included
- **Fly.io**: Volumes available for persistent storage
- **Cyclic.sh**: File system persists between deployments

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is configured for your frontend domain
   - Check that API URLs are correct

2. **Database Not Persisting**
   - Verify the deployment platform supports persistent storage
   - Check file permissions and paths

3. **Build Failures**
   - Ensure all dependencies are in package.json
   - Check Node.js version compatibility

4. **Environment Variables Not Working**
   - Verify variable names (REACT_APP_ prefix for frontend)
   - Redeploy after adding environment variables

## Cost Estimation

### Free Tier Limits
- **Render**: 750 hours/month, 512MB RAM
- **Vercel**: 100GB bandwidth, 100 serverless functions
- **Netlify**: 100GB bandwidth, 300 build minutes
- **Fly.io**: 3 shared-cpu-1x VMs, 3GB RAM

## Next Steps

1. **Domain Setup**: Configure custom domain names
2. **SSL Certificates**: Most platforms provide free SSL
3. **Monitoring**: Set up uptime and error monitoring
4. **Backup Strategy**: Implement regular database backups
5. **Scaling**: Plan for increased traffic and data

---

**Note**: This deployment guide is optimized for hackathon and small-scale production use. For enterprise applications, consider more robust database solutions like PostgreSQL or MongoDB with proper backup and scaling strategies.