# Railway Deployment Guide

This guide walks through deploying TaskFlow to Railway with full CI/CD integration.

## Prerequisites
- GitHub account with repository access
- Railway account ([railway.app](https://railway.app))
- Git installed locally

## Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app) and sign in
2. Click "Create New Project"
3. Select "Deploy from GitHub"
4. Authorize Railway to access your GitHub account
5. Search for and select your `taskflow` repository
6. Click "Deploy"

Railway will auto-detect the project and create a service for the backend.

## Step 2: Add PostgreSQL Database

1. In your Railway project dashboard, click "Add Service"
2. Select "PostgreSQL"
3. Railway automatically creates a PostgreSQL instance and sets the `DATABASE_URL` environment variable

## Step 3: Configure Environment Variables

In the Railway project, navigate to **Variables** and add:

```
JWT_SECRET = your-secure-random-key-here
CLIENT_URL = https://your-app-name.railway.app
NODE_ENV = production
```

**Note**: Do NOT set `DATABASE_URL` manually. Railway sets this automatically when PostgreSQL is added.

## Step 4: Configure Build & Deploy Settings

1. Click the service in your Railway project
2. Go to the **Settings** tab
3. Under "Build", ensure:
   - Builder: `Nixpacks` (default)
   - Buildpack: Leave as auto-detect
4. Under "Deploy", set:
   - Start Command: `cd backend && npm start`
5. Save settings

## Step 5: Deploy

1. Push any changes to your GitHub `main` branch
2. Railway automatically detects the push and re-deploys
3. Monitor the deployment in the **Deployments** tab

**First deployment** typically takes 3-5 minutes.

## Step 6: Access Your App

1. In Railway, click on your service to view details
2. Find the **Public URL** (e.g., `https://taskflow-production.railway.app`)
3. The API is available at `https://taskflow-production.railway.app/api`
4. Update your `CLIENT_URL` environment variable to match this URL

## Step 7: Database Migrations (Auto-handled)

- Sequelize automatically runs `sync()` on app startup
- Database tables are created if they don't exist
- Admin user is seeded on first run

No manual migration commands are needed.

## Troubleshooting

### Build Fails
- Check Railway logs: **Logs** tab in your service
- Ensure both `backend/package.json` and `frontend/package.json` exist
- Verify Node.js version compatibility (use Node 16+)

### App Crashes on Startup
- Check logs for database connection errors
- Verify `DATABASE_URL` is set correctly
- Ensure PostgreSQL service is running

### API Not Responding
- Check if backend service is running: Railway dashboard **Status** tab
- Verify `JWT_SECRET` is set
- Check CORS is allowing your frontend domain

### Database Issues
- Reset database: Stop service → Delete PostgreSQL → Re-add PostgreSQL
- **Warning**: This deletes all data

## Environment Setup Checklist

- [ ] GitHub repository connected to Railway
- [ ] PostgreSQL database added
- [ ] `JWT_SECRET` set
- [ ] `CLIENT_URL` set to your public Railway URL
- [ ] `NODE_ENV=production`
- [ ] Backend service deployed successfully
- [ ] Database tables created (check logs)
- [ ] Admin user seeded (check logs on first deploy)

## Continuous Deployment

Railway automatically re-deploys when you push to GitHub:
1. Push code to main branch
2. Railway detects push
3. Runs build process (npm install, npm run build)
4. Runs start command
5. App is live within 3-5 minutes

## Monitoring

Use Railway's built-in monitoring:
- **Logs**: Real-time application logs
- **Metrics**: CPU, memory, disk usage
- **Deployments**: History of all deployments
- **Status**: Current service status

## Cost

Railway's free tier includes:
- 500 GB-hours of compute
- $5 credit per month
- Sufficient for development/testing

Production apps may require paid plans.

## Next Steps

1. Visit your app URL and create an account
2. Create a project and invite team members
3. Start tracking tasks!

For additional help, see the main [README.md](./README.md).
