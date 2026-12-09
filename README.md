# Smart-Hospital-Management-System
A full-stack Hospital Management System built using React, Node.js, Express.js, PostgreSQL, Railway, Render, and Vercel. The platform enables hospitals to manage patients, doctors, appointments, medical records, reports, laboratory tests, and payments through role-based dashboards.

See [Deployment](#deployment) to configure the frontend and API on your own hosting projects.

Features
Admin Module
Admin Login
Dashboard Analytics
Manage Doctors
Manage Patients
Manage Users
View Reports
Manage Laboratory Tests
Appointment Monitoring
Doctor Module
Doctor Login
View Appointments
Add Medical History
Create Medical Records
View Patient Details
Upload Reports
Patient Module
Register & Login
Book Appointments
View Medical History
Download Reports
View Test Results
View Bills
Laboratory Module
Manage Test Requests
Upload Test Results
Generate Patient Reports
AI Integration
AI-powered report generation support
Medical data processing
Future-ready AI healthcare enhancements
Tech Stack
Frontend
React.js
React Router
Axios
Tailwind CSS
Vite
Backend
Node.js
Express.js
JWT Authentication
Multer File Upload
REST APIs
Database
PostgreSQL
Deployment
Railway (Database)
Render (Backend)
Vercel (Frontend)

________________________________________________________________________________________________________________________________________________________________________________________________________________________
Project Structure:

AI-HOSPITAL-DASHBOARD
│
├── client
│   ├── public
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   └── App.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   ├── server.js
│   └── package.json
│
└── README.md

_________________________________________________________________________________________________________________________________________________________________________________________________________________


## Local setup

1. Create a PostgreSQL database. Apply `server/schema.sql` to a fresh development database with `psql -v ON_ERROR_STOP=1 -f server/schema.sql`. For an existing deployment, review its patient ID relationships and existing tables before applying schema changes.
2. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` and `JWT_SECRET`. Install server dependencies with `npm ci` in the server directory. Run `node test-db.js` there to check the connection and `npm start` to start Express.
3. Copy `client/.env.example` to `client/.env`. Run `npm ci` and `npm run dev` in the client directory.
4. Public registration creates patient accounts. An existing administrator provisions staff accounts. A fresh database needs an administrator provisioned by the database operator with a bcrypt password hash.

Google sign-in, password reset email, and Gemini use their corresponding environment variables. The Flask prediction service runs independently. Install `ai/requirements.txt` and start it with `python ai/app.py`.

## Main API routes

| Workflow | Routes |
| --- | --- |
| Authentication | `POST /api/auth/register`, `POST /api/auth/login`, `PUT /api/auth/password` |
| Patient appointments | `GET /api/patient/appointments`, `POST /api/patient/appointments/book` |
| Doctor care | `GET /api/doctor/patients`, `POST /api/doctor/lab-tests`, `POST /api/doctor/prescriptions` |
| Laboratory | `GET /api/laboratory/tests`, `GET /api/laboratory/reports`, `POST /api/laboratory/reports` |
| Pharmacy | `GET/POST /api/pharmacy/medicines`, `GET/POST /api/pharmacy/sales`, `GET /api/pharmacy/prescriptions` |
| Billing | `GET/POST /api/billing`, `GET /api/patient/bills` |

## Deployment

### Render backend

Import the repository as a Blueprint using [render.yaml](render.yaml). For an existing Render Web Service, set the root directory to `server`, the build command to `npm ci --omit=dev`, the start command to `npm start`, and the health check path to `/`.

Set `DATABASE_URL` to the Supabase PostgreSQL connection URI. The Blueprint generates `JWT_SECRET` if the service does not already have one. Verify that the Render URL returns JSON with `success: true` for `GET /`.

Add `GEMINI_API_KEY` for live chat, `GOOGLE_CLIENT_ID` for Google sign-in, and `EMAIL_USER`, `EMAIL_PASS`, and `CLIENT_URL` for password reset email. Set `CLIENT_URL` to the production Vercel origin.

### Vercel frontend

Set the root directory to `client`, framework to Vite, install command to `npm ci`, build command to `npm run build`, and output directory to `dist`. The existing `client/vercel.json` handles dashboard routes.

Set `VITE_API_URL` to the new Render origin, without a trailing slash or `/api`, then redeploy. If Google sign-in is enabled, set `VITE_GOOGLE_CLIENT_ID` to the same OAuth client ID as the backend and add the Vercel origin to Google's authorized JavaScript origins.

### Credentials

Keep secret values in the host's environment settings or a local ignored `.env` file. For credentials previously committed to Git, rotate the database password, JWT signing secret, email app password, and Gemini key wherever applicable. Rotating `JWT_SECRET` ends sessions signed with the old value.

Screenshots

_____________________________________________________________________________________________________________________________________________________________________________________________

Add screenshots here:

Login Page
Admin Dashboard
Doctor Dashboard
Patient Dashboard
Appointment Management
Reports Management

__________________________________________________________________________________________________________________________________________________________________________________________________
Future Enhancements:

AI Disease Prediction
AI Chat Assistant
Email Notifications
SMS Notifications
Video Consultation
Prescription Generator
Cloud Storage Integration

_______________________________________________________________________________________________________________________________________________________________________________________________________

Author:

Thanuj Chaduvu

GitHub: https://github.com/Thanujchaduvu
LinkedIn: Add your LinkedIn URL
License

This project is licensed under the MIT License
