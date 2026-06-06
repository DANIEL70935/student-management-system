# Student Management System (Admin / Teacher / Student)

Production-ready MERN-style application:
- Frontend: React (Vite) + react-router
- Backend: Node.js + Express + MongoDB (Mongoose)
- Auth: JWT + Role-based access control (RBAC)

## Tech Stack
- Node.js 18+ (tested with Node 24)
- MongoDB (local or hosted)
- npm

## Project Structure
- `backend/` - Express API, models, auth, RBAC, seed
- `frontend/` - React UI (role dashboards + protected routes)
- `docs/` - API overview and schema notes

## Prerequisites
1. Install Node.js and npm
2. Run MongoDB (example connection string below)

## Environment Variables
### Backend (.env)
Create `backend/.env`:
```bash
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/sms_db
JWT_SECRET=change_me_super_secret
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend
No required `.env` in this template (API base is configured in code). You can change:
- `frontend/src/lib/api.js` `API_BASE_URL`

## Setup & Run
### 1) Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:4000`.

### 2) Frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Seed Sample Data
After MongoDB is running and backend is configured:
```bash
cd backend
npm run seed
```
This seeds:
- Admin user
- Teacher users
- Student users
- Courses, enrollments
- Attendance and exam data

Use seeded credentials (printed during seed):
- Admin: `admin@example.com` / `Admin123!`

## Roles & Permissions
- **Admin**
  - Manage students, teachers, courses, attendance, exams, fees
- **Teacher**
  - Mark attendance, manage marks, view student information
- **Student**
  - View profile, attendance, grades, enrolled courses, fee status

## Key API Endpoints
Auth:
- `POST /api/auth/login`

Admins/Teachers/Students (examples):
- `GET /api/students` (Admin)
- `GET /api/teachers` (Admin)
- `GET /api/courses` (Admin)
- `GET /api/me` (any authenticated role)
- `POST /api/attendance/mark` (Teacher)
- `POST /api/marks` (Teacher)
- `GET /api/my/attendance` (Student)
- `GET /api/my/grades` (Student)

Detailed endpoints documented in `docs/api.md`.

## Notes
- This project uses REST APIs and Mongoose models.
- Validation is implemented with `zod`.
- Errors are returned as consistent JSON responses.

