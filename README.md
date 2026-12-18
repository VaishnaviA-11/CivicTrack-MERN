# CivicTrack — Public Issue Reporting and Tracking

A MERN-stack prototype where citizens can report local public issues and track their progress, while administrators manage complaints.

## Features
- Citizen registration and login (JWT authentication; passwords hashed with bcrypt)
- Citizen complaint submission with optional image upload
- Unique complaint tracking IDs
- Citizen dashboard showing only their own complaints
- Admin dashboard with all complaints, search/filter, status updates and resolution notes
- Server-side validation, authorization checks, file type/size limits and centralized error handling

## Stack
React + Vite, React Router, Axios, Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs, Multer.

## Requirements
- Node.js 18+
- npm
- MongoDB connection string (MongoDB Atlas or local MongoDB)

## Setup

1. Create a MongoDB database and copy its connection string.
2. In `server/`, copy `.env.example` to `.env` and fill in the values:
   - `MONGO_URI`
   - `JWT_SECRET` (use a long random secret)
   - `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

3. **Install and start the backend** (Terminal 1):

   ```bash
   cd server
   npm install
   npm run dev
   ```

4. **Install and start the frontend** (Terminal 2):

   ```bash
   cd client
   npm install
   npm run dev
   ```

5. Open the frontend at http://localhost:5173.

   Backend health check: http://localhost:5000/api/health

The server creates the configured admin account on startup if it does not already exist. Do not expose admin registration publicly.

## Project structure
```
CivicTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── uploads/
│   └── .env
│
└── README.md
```

## Main API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create citizen account |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged-in | Current user |
| POST | `/api/complaints` | Citizen | Submit complaint |
| GET | `/api/complaints/my` | Citizen | List own complaints |
| GET | `/api/complaints/track/:trackingId` | Public | Track complaint using tracking ID
| GET | `/api/admin/complaints` | Admin | List/filter all complaints |
| PATCH | `/api/admin/complaints/:id/status` | Admin | Update status and resolution note |
| GET | `/api/admin/dashboard` | Admin | Dashboard counts |

## Demo workflow
1. Register a citizen account.
2. Sign in and submit an issue, optionally attaching an image.
3. Copy the generated tracking ID and view the report in My Reports.
4. Sign in using the admin credentials configured in `server/.env`.
5. Update the complaint status and add a resolution note.
6. Return to the citizen account and refresh the report.

## Important notes
- This is a demonstration prototype. It does not submit reports to a municipal authority.
- Uploaded images are stored locally in `server/uploads`. For cloud deployment, replace local storage with a service such as Cloudinary or object storage.
- Configure a strong `JWT_SECRET` and never commit `.env`.
- The admin account is created from environment variables. Keep those credentials private.
- Add automated tests and deploy only after verifying the app in your own environment.
- The CodeZero VS Code extension usage log must describe your actual use of the extension. Do not claim activities you did not perform.

## Suggested manual test checklist
- [ ] Reject registration with missing fields or invalid email
- [ ] Reject duplicate email
- [ ] Reject incorrect login credentials
- [ ] Citizen can create a complaint
- [ ] Citizen cannot access another citizen's complaint
- [ ] Citizen cannot call admin endpoints
- [ ] Admin can list and update complaints
- [ ] Invalid status and oversized/non-image uploads are rejected
- [ ] Dashboard counts change after status updates
