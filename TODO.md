# TODO - Student Management System

## Plan
1. Create project skeleton: `backend/` + `frontend/` + `docs/`.
2. Backend: initialize Express app, connect MongoDB via Mongoose, implement models/schemas.
3. Backend: implement JWT auth + RBAC middleware (Admin/Teacher/Student).
4. Backend: implement CRUD/search/filter endpoints: students, teachers, courses, attendance, exams, fees, marks.
5. Backend: implement validation and consistent error handling.
6. Backend: seed sample data scripts.
7. Frontend: initialize React app, implement routing, protected routes by role.
8. Frontend: build role-based dashboards and pages (Admin/Teacher/Student).
9. Frontend: implement tables, search/filter, forms with validation, responsive UI.
10. Documentation: write `README.md` with setup/run instructions.
11. Run smoke tests: start backend + frontend, verify auth flows and sample endpoints.

## Admin Panel Enhancement (requested)
12. Build complete Admin panel UI with:
    - Sidebar navigation
    - Student management page (Add/Edit/Delete/Search, pagination, modal forms, toast)
    - Teacher management page
    - Course management page
    - Attendance management page
    - Exams & Results page
    - Fee management page
    - Dashboard charts
    - Responsive design, CRUD forms, validation
    - Use existing REST APIs + JWT auth

## Status
- Core MERN skeleton generated.
- Frontend currently has basic role dashboards only; Admin CRUD pages not implemented.

