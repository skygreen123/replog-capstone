# RepLog — Fitness & Workout Logger (Capstone Project)

## 1. Project Definition & Specifications
RepLog is a web-based fitness and workout tracking application designed to help users log daily exercise sessions, monitor sets, reps, and total volume lifted, and browse exercises by muscle group.

### Functional Requirements
- **Authentication:** Session-based user sign-in, route protection, and logout.
- **Workout CRUD:** Create, read, and delete workout logs with date, duration, sets, reps, and weight.
- **Exercise Library:** Filterable catalog of exercises categorized by muscle group.
- **Dashboard Analytics:** Real-time calculation of total workouts, total sets, and total volume lifted (kg).

### User Stories
- As a **user**, I want to **sign in to my account** so that **my workout session data stays organized**.
- As a **user**, I want to **log workouts with sets, reps, and weight** so that **I can track my strength progress**.
- As a **user**, I want to **filter exercises by muscle group** so that **I can plan my training routine**.
- As a **user**, I want to **view summary stats on the dashboard** so that **I can monitor my consistency**.

## 2. Component Hierarchy & Routing
- `AuthView (/login)` — User sign-in screen
- `AppView` *(Protected)*
  - `Navbar` — Route navigation & session logout
  - `Dashboard (/dashboard)` — Summary stats cards & recent workout logs
  - `LogWorkout (/workouts)` — Workout entry form & full history list
  - `ExerciseLibrary (/exercises)` — Muscle-group filter tabs & exercise cards

## 3. Folder Structure
- `index.html` — Core UI views and layout structure
- `style.css` — Responsive dark-mode styling
- `mockData.js` — Initial exercise catalog and sample workout records
- `apiService.js` — REST API integration layer with local fallback
- `app.js` — Client-side routing, state management, and CRUD handlers
- `schema.sql` — Relational database schema (MySQL)

## 4. API Contracts
| Method | Endpoint | Request Body | Response |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | `{ name, email }` | `{ user, token }` |
| `GET` | `/api/workouts` | — | `Workout[]` |
| `POST` | `/api/workouts` | `{ title, date, duration, exercise, sets, reps, weight }` | `Workout` |
| `DELETE` | `/api/workouts/:id` | — | `{ message }` |