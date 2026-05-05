# TaskFlow API Documentation

## Base URL

- **Development**: `http://localhost:4000/api`
- **Production**: `https://your-railway-app.railway.app/api`

## Authentication

All endpoints except `/auth/signup` and `/auth/login` require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Error Responses

All error responses follow this format:

```json
{
  "error": "Description of the error"
}
```

HTTP status codes:
- `400` - Bad request
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not found
- `409` - Conflict (duplicate)
- `422` - Validation error
- `500` - Server error

## Authentication Endpoints

### POST /auth/signup

Create a new user account. The first user created becomes an admin.

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response** (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "MEMBER"
  }
}
```

### POST /auth/login

Authenticate and receive a JWT token.

**Request**:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "MEMBER"
  }
}
```

### GET /auth/me

Get current logged-in user information.

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "MEMBER"
}
```

## Projects Endpoints

### GET /projects

List all projects accessible to the current user.

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
[
  {
    "id": "uuid",
    "name": "Q1 Website Redesign",
    "description": "Complete website overhaul",
    "dueDate": "2026-06-30",
    "ownerId": "uuid",
    "owner": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "members": [
      {
        "id": "uuid",
        "name": "Jane Smith",
        "email": "jane@example.com"
      }
    ],
    "createdAt": "2026-05-05T12:00:00Z",
    "updatedAt": "2026-05-05T12:00:00Z"
  }
]
```

### POST /projects

Create a new project.

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "name": "Q1 Website Redesign",
  "description": "Complete website overhaul",
  "dueDate": "2026-06-30"
}
```

**Response** (201):
```json
{
  "id": "uuid",
  "name": "Q1 Website Redesign",
  "description": "Complete website overhaul",
  "dueDate": "2026-06-30",
  "ownerId": "uuid",
  "createdAt": "2026-05-05T12:00:00Z",
  "updatedAt": "2026-05-05T12:00:00Z"
}
```

### GET /projects/:id

Get project details including members and tasks.

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "id": "uuid",
  "name": "Q1 Website Redesign",
  "description": "Complete website overhaul",
  "dueDate": "2026-06-30",
  "ownerId": "uuid",
  "owner": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "members": [
    {
      "id": "uuid",
      "name": "Jane Smith",
      "email": "jane@example.com"
    }
  ],
  "tasks": [
    {
      "id": "uuid",
      "title": "Homepage redesign",
      "status": "in-progress",
      "dueDate": "2026-05-30"
    }
  ]
}
```

### PUT /projects/:id

Update a project (owner or admin only).

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "name": "Q1 Website Redesign v2",
  "description": "Updated description",
  "dueDate": "2026-07-31"
}
```

**Response** (200): Updated project object

### DELETE /projects/:id

Delete a project (owner or admin only).

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true
}
```

### POST /projects/:id/members

Invite a user to the project (owner or admin only).

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "email": "jane@example.com"
}
```

**Response** (201):
```json
{
  "id": "uuid",
  "userId": "uuid",
  "projectId": "uuid"
}
```

### DELETE /projects/:id/members/:userId

Remove a member from the project (owner or admin only).

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true
}
```

## Tasks Endpoints

### GET /tasks

List all tasks accessible to the current user.

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
[
  {
    "id": "uuid",
    "title": "Design homepage mockup",
    "description": "Create high-fidelity mockups",
    "status": "in-progress",
    "dueDate": "2026-05-30",
    "projectId": "uuid",
    "assignedToId": "uuid",
    "createdById": "uuid",
    "assignee": {
      "id": "uuid",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "createdAt": "2026-05-05T12:00:00Z",
    "updatedAt": "2026-05-05T12:00:00Z"
  }
]
```

### POST /tasks

Create a new task.

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "title": "Design homepage mockup",
  "description": "Create high-fidelity mockups",
  "status": "todo",
  "dueDate": "2026-05-30",
  "projectId": "uuid",
  "assignedToId": "uuid"
}
```

**Response** (201): Created task object

### GET /tasks/:id

Get task details.

**Headers**: `Authorization: Bearer <token>`

**Response** (200): Task object with assignee and creator info

### PUT /tasks/:id

Update a task (creator, assignee, project owner, or admin).

**Headers**: `Authorization: Bearer <token>`

**Request**:
```json
{
  "title": "Updated title",
  "status": "done",
  "dueDate": "2026-06-15",
  "assignedToId": "uuid"
}
```

**Response** (200): Updated task object

### DELETE /tasks/:id

Delete a task (creator or project owner).

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "success": true
}
```

## Dashboard Endpoints

### GET /dashboard/summary

Get dashboard summary statistics.

**Headers**: `Authorization: Bearer <token>`

**Response** (200):
```json
{
  "projectCount": 5,
  "taskCount": 23,
  "statusCounts": {
    "todo": 8,
    "in-progress": 10,
    "done": 5
  },
  "overdueCount": 2
}
```

## Role-Based Access

### ADMIN
- Can view and manage all projects and tasks
- Can delete any project or task
- Can invite/remove users from any project

### MEMBER
- Can only access projects they own or are invited to
- Can only manage tasks in their projects
- Can only delete projects they own
- Can only manage tasks they created

## Rate Limiting

Currently no rate limiting. Production deployments should implement rate limiting for security.

## Examples

### Complete workflow

1. **Sign up**:
   ```bash
   curl -X POST http://localhost:4000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{"name":"John","email":"john@example.com","password":"Pass123!"}'
   ```

2. **Create a project**:
   ```bash
   curl -X POST http://localhost:4000/api/projects \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{"name":"My Project","description":"My first project"}'
   ```

3. **Create a task**:
   ```bash
   curl -X POST http://localhost:4000/api/tasks \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{"title":"Task 1","projectId":"<project-id>"}'
   ```

4. **Get dashboard summary**:
   ```bash
   curl http://localhost:4000/api/dashboard/summary \
     -H "Authorization: Bearer <token>"
   ```
