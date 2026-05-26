# YK Buses Booking System

A complete fullstack bus booking system for `yk_buses_booking` using:

- Express.js with ES Modules
- MySQL using `mysql2/promise`
- Session authentication stored in MySQL
- Bcrypt password encryption
- Role-based access: `manager` and `customer`
- React + Vite
- Tailwind CSS sleek minimal TripAdvisor-inspired UI

This zip does **not** include `node_modules`. Install dependencies yourself using `npm install`.

---

## Main Features

### Manager

- Login securely using session auth
- Create, read, update, and delete buses
- Create, read, update, and delete schedules
- View dashboard statistics
- View passenger report grouped by each route/schedule
- Filter report by a specific schedule

### Customer

- Register/login securely
- View active travel schedules
- See booked/available seats
- Select one seat and book it
- View only their own bookings

### Security and Production Details

- Passwords are hashed with bcrypt
- Sessions are saved in MySQL, not memory
- Cookies are HTTP-only
- CORS configured with credentials
- Helmet included for basic HTTP security headers
- Zod validation on backend requests
- Role middleware protects manager-only routes
- Duplicate seat prevention using SQL unique constraint: `(scheduleid, seatnumber)`

---

## Database Structure

Database name:

```sql
 yk_buses_booking
```

Tables:

- `yk_users`
- `yk_buses`
- `yk_schedules`
- `yk_bookings`

Your original field names were kept as close as possible, but invalid/typo names were corrected:

- `estimatedarrival time` → `estimatedarrivaltime`
- `tiecketprice` → `ticketprice`
- `seatnumverpayment stautus` → `seatnumber` and `paymentstatus`

---

## Default Accounts

Both accounts use this password:

```txt
password123
```

Manager:

```txt
username: manager
password: password123
```

Customer:

```txt
username: customer
password: password123
```

---

## Folder Structure

```txt
yk-buses-booking/
  backend/
    .env.example
    package.json
    package-lock.json
    schema.sql
    src/
      config/
        db.js
        seed.js
        session.js
      controllers/
        authController.js
        bookingController.js
        busController.js
        scheduleController.js
      middleware/
        auth.js
        errorHandler.js
      routes/
        authRoutes.js
        bookingRoutes.js
        busRoutes.js
        scheduleRoutes.js
      utils/
        asyncHandler.js
        validators.js
      server.js
  frontend/
    .env.example
    package.json
    package-lock.json
    index.html
    src/
      api/
      components/
      context/
      layouts/
      pages/
      utils/
```

---

## Setup Step 1: Create Database

Open MySQL Workbench and run:

```sql
source path/to/backend/schema.sql;
```

Or simply open `backend/schema.sql`, select all, and execute.

It will create:

- database
- tables
- demo manager/customer accounts
- demo buses
- demo schedules

Alternative terminal seed command:

```bash
cd backend
cp .env.example .env
npm install
npm run seed
```

---

## Setup Step 2: Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend URL:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/api/health
```

Backend `.env` example:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=yk_buses_booking
SESSION_SECRET=change_this_to_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

---

## Setup Step 3: Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend URL:

```txt
http://localhost:5173
```

Frontend `.env` example:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Production Build

Build frontend:

```bash
cd frontend
npm install
npm run build
```

The production frontend files will be created inside:

```txt
frontend/dist
```

Run backend in production:

```bash
cd backend
npm install --omit=dev
NODE_ENV=production npm start
```

For production, set a strong session secret:

```env
SESSION_SECRET=a_very_long_random_secret_here
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
```

If frontend and backend are on different domains in production, HTTPS is required because cookies use:

```js
sameSite: 'none'
secure: true
```

---

## Important Routes

### Auth

```txt
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### Manager Buses

```txt
GET    /api/buses
POST   /api/buses
PUT    /api/buses/:id
DELETE /api/buses/:id
```

### Manager Schedules / Customer Schedule Search

```txt
GET    /api/schedules
GET    /api/schedules/active
GET    /api/schedules/:id/seats
POST   /api/schedules
PUT    /api/schedules/:id
DELETE /api/schedules/:id
```

### Bookings

```txt
POST /api/bookings
GET  /api/bookings/mine
GET  /api/bookings/report
```

---

## Common Commands

Backend:

```bash
cd backend
npm install
npm run dev
npm start
npm run seed
```

Frontend:

```bash
cd frontend
npm install
npm run dev
npm run build
npm run preview
```

---

## Notes

- Do not upload `node_modules` to hosting or GitHub.
- Use `.env.example` to create your own `.env` files.
- Run `schema.sql` before starting the backend.
- The app is intentionally clean and minimal, but the main real features are fully wired.
