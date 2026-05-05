# TaskFlow — Team Task Manager

A full-stack task management application with project collaboration, role-based access control, and real-time task tracking.

## 🎯 Features

- **Authentication**: Secure signup/login with JWT sessions
- **Role-Based Access**: Admin and Member roles with granular permissions
- **Project Management**: Create projects, invite team members, manage collaborators
- **Task Management**: Create, assign, track task status (todo, in-progress, done), set due dates
- **Dashboard**: Summary view of projects, tasks, and overdue items
- **Team Collaboration**: Invite members by email, view team assignments
- **Status Tracking**: Monitor task progress and identify overdue items

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Local Development

1. **Clone and install**:
   ```bash
   cd taskflow
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Set up environment files**:
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   
   # Frontend
   cp frontend/.env.example frontend/.env
   ```

3. **Run both services** (from root):
   ```bash
   npm run dev
   ```
   - Backend: http://localhost:4000
   - Frontend: http://localhost:5173

4. **Default admin login**:
   - Email: `admin@taskflow.com`
   - Password: `Admin123!`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user info

### Projects
- `GET /api/projects` - List accessible projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Invite team member
- `DELETE /api/projects/:id/members/:userId` - Remove team member

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task (status, assignment, dates)
- `DELETE /api/tasks/:id` - Delete task

### Dashboard
- `GET /api/dashboard/summary` - Get stats (projects, tasks, overdue)

## 🚀 Deployment on Railway

### 1. Create Railway Project
- Visit [railway.app](https://railway.app)
- Connect your GitHub account
- Create new project from this repository

### 2. Add PostgreSQL
- In Railway dashboard: Add → PostgreSQL
- Railway will auto-set `DATABASE_URL`

### 3. Set Environment Variables
In Railway project settings, add:
```
JWT_SECRET=your-secure-secret-key-here
CLIENT_URL=https://your-deployed-url.railway.app
NODE_ENV=production
```

### 4. Deploy
- Push to GitHub → Railway auto-deploys
- Backend runs on assigned Railway port
- Update `CLIENT_URL` in env after getting deployment URL

### 5. First Setup
Once deployed, create your admin account via signup (first user becomes admin).

## 🏗 Project Structure

```
taskflow/
├── backend/
│   ├── src/
│   │   ├── index.js              # Express app entry
│   │   ├── middleware/
│   │   │   └── auth.js           # JWT middleware
│   │   ├── models/               # Sequelize models (User, Project, Task)
│   │   └── routes/               # API routes
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main routing
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx   # Auth state management
│   │   ├── pages/                # Page components
│   │   └── styles.css            # Global styles
│   └── package.json
└── README.md
```

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- CORS enabled with configurable origins
- SQL injection protection via Sequelize ORM
- Input validation on all endpoints
- Helmet security headers

## 📝 Notes

- **First signup becomes admin** — subsequent signups are regular members
- **SQLite for local dev** — automatically creates and seeds database
- **PostgreSQL for production** — Railway deployment uses PostgreSQL
- **Environment-aware** — automatically detects DATABASE_URL for production
- **Token expiry** — JWT tokens expire after 7 days

## 🛠 Development

### Backend Structure
- **Models**: User (auth), Project (team collaboration), Task (work items), ProjectMember (join table)
- **Middleware**: JWT authentication, role verification
- **Routes**: RESTful endpoints with proper status codes and error handling

### Frontend Features
- **React Router** for client-side navigation
- **Context API** for state management
- **Responsive CSS** with dark theme
- **Form validation** with express-validator on backend

## 📞 Support

For issues or feature requests, check the GitHub repository.

## 📄 License

MIT
