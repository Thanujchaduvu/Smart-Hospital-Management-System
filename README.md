# Smart-Hospital-Management-System
A full-stack Hospital Management System built using React, Node.js, Express.js, PostgreSQL, Railway, Render, and Vercel. The platform enables hospitals to manage patients, doctors, appointments, medical records, reports, laboratory tests, and payments through role-based dashboards.

Live Demo
Frontend

https://smart-hospital-management-system-nu.vercel.app/

Backend API

https://smart-hospital-management-system-bqw6.onrender.com/
_________________________________________________________________________________________________________________________________________________________________________________________________________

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

Deployment:

Backend (Render):

Build Command:
npm install

Start Command:
node server.js

Database (Railway):

Set `DATABASE_URL` in the backend environment.

Frontend (Vercel):

Framework : Vite
Root Directory : client

Build Command :
npm run build

Output Directory :
dist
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
