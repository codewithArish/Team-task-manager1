# TaskFlow Demo Script (5-Minute Video)

## Demo Walkthrough

This script guides a 2-5 minute demo video of TaskFlow's key features.

### Setup (Before Recording)
```bash
npm run dev
# Wait for both services to start
# Backend: http://localhost:4000
# Frontend: http://localhost:5173
```

### Demo Flow

#### 1. **Landing & Authentication** (30 seconds)
- [ ] Open http://localhost:5173 in browser
- [ ] Show signup form
- [ ] Create account: 
  - Name: "John Davis"
  - Email: "john@company.com"
  - Password: "Demo123!"
- [ ] Show successful login → Dashboard
- [ ] **Narrate**: "TaskFlow is a team task management platform. Users sign up and are automatically authenticated with JWT tokens."

#### 2. **Create First Project** (45 seconds)
- [ ] On dashboard, scroll to "Create a Project" form
- [ ] Fill in:
  - Name: "Q2 Website Redesign"
  - Description: "Complete overhaul of our website"
  - Due Date: "2026-07-31"
- [ ] Click "Create Project"
- [ ] Show project appears in "Active Projects" list
- [ ] Click on project to view details
- [ ] **Narrate**: "Projects are created with descriptions and due dates. The project owner can manage team members and tasks."

#### 3. **Add Team Member** (30 seconds)
- [ ] Show "Team Members" section (only project creator for now)
- [ ] Scroll to "Invite member" input
- [ ] Enter "jane@company.com"
- [ ] Click "Invite member"
- [ ] Show success message
- [ ] **Narrate**: "Project owners can invite team members by email. This enables team collaboration."

#### 4. **Create Tasks** (1 minute)
- [ ] Scroll to "Create Task" form
- [ ] Create Task 1:
  - Title: "Design Homepage"
  - Description: "Create high-fidelity mockups"
  - Due Date: "2026-05-30"
  - Click "Create task"
- [ ] Create Task 2:
  - Title: "Set up responsive layout"
  - Description: "Ensure mobile/tablet compatibility"
  - Click "Create task"
- [ ] Create Task 3:
  - Title: "Performance optimization"
  - Click "Create task"
- [ ] Show all 3 tasks in the project view
- [ ] **Narrate**: "Team members can create multiple tasks. Each task can have a title, description, and due date. Tasks are assigned to projects automatically."

#### 5. **Dashboard Overview** (30 seconds)
- [ ] Navigate to Dashboard (home)
- [ ] Point out the statistics cards:
  - Projects: 1
  - Tasks: 3
  - Overdue: 0 (none yet)
- [ ] Show recent tasks list
- [ ] **Narrate**: "The dashboard provides an at-a-glance view of all projects, tasks, and overdue items. This helps teams stay organized."

#### 6. **Role-Based Access Demo** (1 minute)
- [ ] Click "Logout"
- [ ] Sign up as new user:
  - Name: "Jane Smith"
  - Email: "jane@company.com"
  - Password: "Demo123!"
- [ ] Show empty dashboard (no projects for Jane yet)
- [ ] **Narrate**: "Jane is a regular member who hasn't been invited to any projects yet. She sees no projects or tasks."
- [ ] Logout
- [ ] Login as John again
- [ ] Go to project
- [ ] Show Jane is listed as a team member
- [ ] Logout again
- [ ] Login as Jane
- [ ] Show project now appears in Jane's dashboard
- [ ] **Narrate**: "After John invited Jane to the project, Jane can now see and access the project and its tasks. This demonstrates role-based access control."

#### 7. **Task Management** (30 seconds)
- [ ] As Jane, click on a task
- [ ] Show task details
- [ ] Update task status (if UI allows inline editing)
- [ ] Create a new task in the project
- [ ] **Narrate**: "Team members can create tasks, view details, and update status. The system tracks who created and who is assigned to each task."

#### 8. **API & Technology** (30 seconds)
- [ ] Show API.md documentation
- [ ] Point to backend routes
- [ ] Show database schema explanation
- [ ] **Narrate**: "TaskFlow uses Node.js/Express for the API, Sequelize ORM for database access, and React for the frontend. The system uses JWT for authentication and PostgreSQL for data persistence."

### Key Features to Highlight

✅ **Authentication**: Signup/login with JWT tokens  
✅ **Role-Based Access**: Admin/Member with different permissions  
✅ **Project Management**: Create, manage, invite members  
✅ **Task Tracking**: Create tasks with status and due dates  
✅ **Team Collaboration**: Email-based invitations  
✅ **Dashboard**: Real-time stats and task overview  
✅ **Responsive UI**: Works on all devices  
✅ **Production-Ready**: Deployed on Railway  

### Technical Highlights

- **Backend**: Express.js with Sequelize ORM
- **Frontend**: React with React Router
- **Database**: PostgreSQL (production), SQLite (development)
- **Security**: JWT authentication, bcryptjs hashing, RBAC
- **Deployment**: Railway with auto CI/CD

### Demo Tips

1. **Pacing**: Speak clearly and don't rush through features
2. **Navigation**: Have two browser tabs ready (dashboard and project)
3. **Data**: Pre-create some tasks so they appear immediately
4. **Errors**: Have an error case ready (duplicate email, invalid password)
5. **Mobile**: If possible, show responsive design on mobile view
6. **API**: Optionally show API calls in browser DevTools Network tab

### Troubleshooting

- **Server not responding**: Check both services are running (`npm run dev`)
- **Frontend can't load**: Clear browser cache and hard refresh (Ctrl+Shift+R)
- **Database issues**: Delete SQLite database and restart backend
- **Slow performance**: Reduce demo complexity, pre-cache data

### Expected Demo Time

- Full walkthrough: 4-5 minutes
- Quick version (skip step 6): 2-3 minutes
- Extended version (include API calls): 6-7 minutes

### Video Recording Setup

```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend  
cd frontend
npm run dev

# Open browser to http://localhost:5173
# Use screen recording tool (OBS, Loom, etc.)
# Record demo script
# Upload to GitHub or demo platform
```

### Post-Demo Talking Points

- Explain architecture decisions
- Discuss security measures
- Explain database relationships
- Describe deployment process
- Mention future enhancements
- Answer questions about scalability

---

**Record as**: MP4 or WebM format
**Resolution**: 1920x1080 or 1280x720  
**Duration**: 2-5 minutes
**Upload to**: GitHub (Releases) or cloud storage
