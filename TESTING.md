# TaskFlow Setup & Testing Guide

## Quick Reference

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start both backend and frontend |
| `cd backend && npm start` | Start backend only (port 4000) |
| `cd frontend && npm run dev` | Start frontend only (port 5173) |
| `cd frontend && npm run build` | Build frontend for production |

## Local Testing

### 1. Start Services

From the project root, run both services:
```bash
npm run dev
```

This starts:
- Backend API: http://localhost:4000
- Frontend UI: http://localhost:5173

### 2. Create Your First Account

1. Go to http://localhost:5173
2. Click "Sign up"
3. Enter name, email, and password
4. The first user becomes an **ADMIN**

### 3. Test Core Features

#### Create a Project
1. Dashboard → "Create a Project" form
2. Enter project name, description, due date
3. Click "Create Project"

#### Add Team Members
1. Click on a project
2. Scroll to "Team Members"
3. Enter email of another registered user
4. Click "Invite member"

#### Create Tasks
1. In project view → "Create Task" form
2. Enter title, description, due date
3. Click "Create task"

#### Change Task Status
1. In task card, update the status field
2. Changes reflect immediately

#### View Dashboard
1. Go to homepage after login
2. See summary stats: projects, tasks, overdue items

### 4. Test Role-Based Access

**Create a second account**:
1. Log out (logout button in header)
2. Sign up with different email
3. This account is a MEMBER

**Permission differences**:
- **ADMIN**: Can see/edit all projects and tasks
- **MEMBER**: Can only see projects they're invited to

### 5. Test Invite Flow

1. **Account 1** (admin): Create project → invite Account 2 email
2. **Account 2** (member): Login → see project in list
3. **Account 2**: Can create tasks in the project
4. **Account 1**: Can see Account 2's tasks

## API Testing with curl

### Test Signup
```bash
curl -X POST http://localhost:4000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

Save the returned `token` for authenticated requests.

### Test Get Current User
```bash
curl http://localhost:4000/api/auth/me \
  -H "Authorization: Bearer <token>"
```

### Test List Projects
```bash
curl http://localhost:4000/api/projects \
  -H "Authorization: Bearer <token>"
```

### Test Create Project
```bash
curl -X POST http://localhost:4000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Project",
    "description": "A test project",
    "dueDate": "2026-12-31"
  }'
```

Save the returned `id` for task operations.

### Test Create Task
```bash
curl -X POST http://localhost:4000/api/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "A test task",
    "projectId": "<project-id>",
    "status": "todo",
    "dueDate": "2026-06-30"
  }'
```

### Test Dashboard Summary
```bash
curl http://localhost:4000/api/dashboard/summary \
  -H "Authorization: Bearer <token>"
```

## Troubleshooting

### Frontend can't connect to backend
- Check backend is running on port 4000
- Verify VITE_API_URL in frontend/.env is `http://localhost:4000/api`
- Check browser console for CORS errors

### Backend won't start
- Ensure Node 16+ is installed: `node --version`
- Check npm dependencies: `cd backend && npm install`
- Verify PORT 4000 is not in use: `netstat -an | grep 4000`

### Database error
- Delete `backend/database.sqlite` to reset
- Backend auto-creates on next start

### Tasks not showing up
- Verify task was created with correct projectId
- Check you have project membership (admin sees all)

## Demo Script (5-minute walkthrough)

1. **Start services**: `npm run dev` (wait 30s for startup)
2. **Sign up**: John (admin@test.com, Test123!)
3. **Create project**: "Website Redesign"
4. **Create task**: "Design homepage"
5. **Sign out & sign up**: Jane (jane@test.com, Test123!)
6. **Show Jane sees no projects** (member without invite)
7. **Switch to John account**, invite jane@test.com
8. **Switch to Jane**, show project now visible
9. **Show dashboard** with stats
10. **Create task** "Responsive design"
11. **Show task management** (create, edit status)

This demonstrates:
- ✓ Authentication
- ✓ Role-based access
- ✓ Project management
- ✓ Team collaboration
- ✓ Task tracking

## Production Checklist

Before deploying to Railway:

- [ ] `backend/.env` has strong `JWT_SECRET`
- [ ] `backend/.env` has `NODE_ENV=production`
- [ ] Frontend built: `cd frontend && npm run build`
- [ ] Git committed all changes
- [ ] GitHub repo is public (for Railway access)
- [ ] Railway PostgreSQL database added
- [ ] All environment variables set in Railway dashboard
- [ ] Backend start command is correct
- [ ] `CLIENT_URL` points to Railway app URL

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full Railway guide.
