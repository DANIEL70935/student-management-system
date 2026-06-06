# API Documentation (REST)

Base URL: `http://localhost:4000`

## Auth
### Login
`POST /api/auth/login`
- Body: `{ "email": string, "password": string }`
- Response: `{ "token": string, "user": { ... } }`

### Me
`GET /api/auth/me`
- Auth required
- Response: current user + populated role info

## Students (Admin)
### List
`GET /api/students?search=&courseId=&page=&limit=`

### Create
`POST /api/students`

### Get by ID
`GET /api/students/:id`

### Update
`PUT /api/students/:id`

### Delete
`DELETE /api/students/:id`

## Teachers (Admin)
Analogous CRUD endpoints under `/api/teachers`

## Courses (Admin)
CRUD under `/api/courses`

## Attendance
### Teacher: mark attendance
`POST /api/attendance/mark`
- Body: `{ courseId, date, records: [{ studentId, status }] }`

### Student: view my attendance
`GET /api/my/attendance`

## Exams & Marks
### Teacher: create exam
`POST /api/exams`

### Teacher: record marks
`POST /api/marks`
- Body: `{ examId, records: [{ studentId, score }] }`

### Student: my grades
`GET /api/my/grades`

## Fees
### Admin: set fee schedule
`POST /api/fees/schedules`

### Admin: record fee payment
`POST /api/fees/payments`

### Student: fee status
`GET /api/my/fees`

