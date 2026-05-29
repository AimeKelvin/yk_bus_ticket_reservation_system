# Y-BUS Booking System

Production-ready full-stack bus booking system with a Node.js/Express/MySQL backend and a React/Vite frontend.

## Main fixes included

- Fixed customer active schedule visibility by removing the fragile `departuretime >= NOW()` filter from the customer active schedules endpoint.
- Active customer schedules now show only schedules with `schedulestatus = 'active'` and available seats.
- Added clearer booking validation for already-booked seats and unavailable schedules.
- Reworked the admin/manager interface into a real dashboard layout with a sidebar.
- Redesigned the UI using only white, black, and grey.
- Added toast notifications for create, update, delete, login, registration, booking, and loading errors.
- Refactored frontend components and pages for easier reading and debugging.
- Added `.env.example` files for backend and frontend.

## Default accounts

Both default users use this password:

```txt
password123
```

| Role | Username |
| --- | --- |
| Manager | manager |
| Customer | customer |

## Backend setup

```bash
cd backend-project
npm install
cp .env.example .env
npm run seed
npm run dev
```

Backend runs on:

```txt
http://localhost:1300
```

## Frontend setup

```bash
cd frontend-project
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

## Production build

```bash
cd frontend-project
npm run build
```

The frontend build output is created in:

```txt
frontend-project/dist
```

For backend production:

```bash
cd backend-project
npm install --omit=dev
npm start
```

## Database

The database schema and seed data are in:

```txt
backend-project/schema.sql
```

Run this to recreate and seed the database:

```bash
cd backend-project
npm run seed
```
