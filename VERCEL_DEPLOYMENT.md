# Vercel Deployment Guide

## Issue Resolved
Fixed 404 errors for `/api/algorithms` and `/api/process` endpoints on Vercel deployment.

## What Was Changed

### 1. **Created Serverless Functions** (`api/` folder)
- `api/algorithms.js` - Handles GET requests to fetch algorithm catalog
- `api/process.js` - Handles POST requests to process cryptographic operations
- These replace the Express server that was running locally on port 3001

### 2. **Updated Vercel Configuration** (`vercel.json`)
- Configured Node.js 20.x runtime for serverless functions
- Set up CORS headers for API endpoints
- Configured build and output directories

### 3. **Key Features**
- ✅ Automatic request body parsing for serverless environment
- ✅ Proper CORS headers for frontend requests
- ✅ Error handling with appropriate HTTP status codes
- ✅ Support for all cryptographic algorithms (SHA256, bcrypt, scrypt, argon2)

## Deployment Steps

### First Time Setup
1. Push changes to your Git repository (including `api/` folder and `vercel.json`)
2. Connect repository to Vercel (if not already connected)
3. Vercel will automatically:
   - Build the frontend (Vite)
   - Create serverless functions from the `api/` folder
   - Deploy both together

### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## How It Works

**Local Development** (unchanged):
- Frontend: http://localhost:5173 (Vite)
- Server: http://localhost:3001 (Express)
- Vite proxies `/api` requests to port 3001

**Vercel Deployment** (new):
- Frontend: served by Vercel CDN
- API: serverless functions in `api/` folder
- Both at same domain (e.g., `your-app.vercel.app`)

## Troubleshooting

### Still Getting 404 Errors?
1. Make sure the `api/` folder is committed and pushed to Git
2. Check Vercel deployment logs for build errors
3. Verify CORS headers are being sent (check Network tab in browser)

### Performance Issues?
- Native dependencies (bcryptjs, argon2) work in Vercel's serverless environment
- If you encounter timeout issues, increase `maxDuration` in `vercel.json`

### Local Testing
Continue using the existing setup:
```bash
npm run dev
# Frontend and server run together with API proxy
```

## File Structure
```
project/
├── api/                    # New: Serverless functions (Vercel)
│   ├── algorithms.js      # GET /api/algorithms
│   └── process.js         # POST /api/process
├── vercel.json            # New: Vercel configuration
├── server/                # Existing: Local development server
├── src/                   # Existing: React frontend
└── package.json           # Existing: dependencies
```
