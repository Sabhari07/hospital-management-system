# Hospital Management System (React + Express + MySQL)

## Requirements
- Node.js 18 or newer
- MySQL 8 or newer
- npm

## 1. Create the database
Open MySQL Workbench or the MySQL command line and run `database/hospital.sql`.

## 2. Configure and start the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then set your MySQL password and a long random JWT secret.
Add a private `ADMIN_SETUP_KEY` value to `.env` as well.

Example `.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hospital_db
JWT_SECRET=use_a_long_random_secret_here
CLIENT_URL=http://localhost:5173
ADMIN_SETUP_KEY=make_a_private_one_time_setup_key
```
Start:
```bash
npm run dev
```
API health check: http://localhost:5000/api/health

## 3. Create the first admin account
Use Postman, Thunder Client, or curl. Send a POST request to
`http://localhost:5000/api/auth/register` with JSON:
```json
{
  "name": "Hospital Admin",
  "email": "admin@example.com",
  "password": "ChangeThisPassword123",
  "setupKey": "the_same_value_as_ADMIN_SETUP_KEY"
}
```
After the first admin is created, remove or rotate `ADMIN_SETUP_KEY` and disable public registration by removing the `/register` route in `backend/routes/authRoutes.js`. Then use the login page.

## 4. Start the React frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally http://localhost:5173, and sign in with the admin credentials.

## API endpoints
Public:
- `POST /api/auth/register` (temporary initial setup; protected by ADMIN_SETUP_KEY)
- `POST /api/auth/login`

All other endpoints require `Authorization: Bearer <JWT>`:
- `GET, POST /api/patients`
- `PUT, DELETE /api/patients/:id`
- `GET, POST /api/doctors`
- `PUT, DELETE /api/doctors/:id`
- `GET, POST /api/appointments`
- `PATCH /api/appointments/:id/status`
- `DELETE /api/appointments/:id`

## Important
This is an educational starter project, not a production-ready hospital information system. Before real use, add role-based access control, audit logging, stronger validation, rate limiting, secure cookie/token handling, backups, HTTPS, consent/privacy controls, and compliance with applicable health-data laws. Do not enter real patient information into a demo deployment.
