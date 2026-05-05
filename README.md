# TaskFlow — Team Task Manager

A full-stack TaskFlow application for project and task management with role-based access control.

## Features

- Authentication with signup/login and JWT-based sessions
- Role-based access control (Admin / Member)
- Project creation, member invitations, and management
- Task creation, assignment, status tracking, and overdue detection
- Dashboard summaries for projects, tasks, and overdue items
- Local SQLite support and PostgreSQL-ready configuration for deployment

## Backend

### Setup

1. Open `backend/.env.example` and copy values into `backend/.env`.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```

### Available endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `POST /api/projects/:id/members`
- `DELETE /api/projects/:id/members/:userId`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/dashboard/summary`

## Frontend

### Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development site:
   ```bash
   npm run dev
   ```
3. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Deployment

The backend is configured to use `DATABASE_URL` for PostgreSQL, making it compatible with Railway deployment.

Use Railway to deploy the backend and set `JWT_SECRET`, `DATABASE_URL`, and `CLIENT_URL` as environment variables.

## Notes

- The first user who signs up is created as an `ADMIN`.
- A seeded admin account is automatically created when the backend first runs using SQLite.
- The frontend expects the backend API to be available at `http://localhost:4000/api` by default.

## Project structure

- `backend/src` — Express API, Sequelize models, middleware, and routes
- `frontend/src` — React UI with routing, authentication context, and dashboard pages
