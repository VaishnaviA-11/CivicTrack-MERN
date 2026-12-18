# CivicTrack – Public Issue Reporting and Tracking System

A MERN-stack application that allows citizens to report local public issues, track their complaints and view status updates. Administrators can manage complaints, update their progress and add resolution notes.

## 1. Problem Statement

Citizens often face difficulties reporting local public issues such as damaged roads, broken streetlights and improper garbage collection. They may also lack a convenient way to track whether their complaints have been addressed.

CivicTrack provides a centralized platform where citizens can submit complaints, receive unique tracking IDs and monitor their progress. Administrators can view and manage submitted complaints through a dedicated dashboard.

## 2. Features and Functionality

### Citizen Features
- Citizen registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Submit complaints with title, category, location and description.
- Optional image upload with complaints.
- Unique tracking ID generated for every complaint.
- Citizen dashboard displaying their own complaints.
- Public complaint tracking using a tracking ID.
- View complaint status and resolution notes.

### Administrator Features
- Secure administrator login.
- Admin dashboard displaying complaint statistics.
- View all submitted complaints.
- Search and filter complaints.
- Update complaint status.
- Add resolution notes.
- Manage complaint progress.

### Additional Features
- Role-based access control.
- Protected API routes.
- Server-side input validation and error handling.
- Image upload handling using Multer.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server |
| React Router | Client-side navigation |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Multer | Image upload handling |
| CSS | User interface styling |

## 4. Application Architecture

CivicTrack follows a three-layer architecture.

### Frontend Layer
React.js handles the user interface, forms, dashboards, navigation and API communication using Axios.

### Backend Layer
Node.js and Express.js handle application logic, authentication, authorization, complaint management and REST API requests.

### Database Layer
MongoDB stores user accounts and complaint information. Mongoose is used to interact with the database.

### Architecture Flow

```text
          CITIZEN / ADMIN
                 |
                 v
          REACT FRONTEND
                 |
                 v
          AXIOS API REQUESTS
                 |
                 v
       NODE.JS + EXPRESS SERVER
                 |
          AUTHENTICATION
          AUTHORIZATION
          BUSINESS LOGIC
                 |
                 v
              MONGODB
                 |
                 v
          API RESPONSE
                 |
                 v
          REACT FRONTEND
```

## 5. Project Structure

```text
CivicTrack/
|
|-- client/
|   |-- public/
|   |-- src/
|       |-- components/
|       |-- context/
|       |-- pages/
|       |-- services/
|       |-- App.jsx
|       |-- main.jsx
|   |-- package.json
|
|-- server/
|   |-- src/
|       |-- config/
|       |-- controllers/
|       |-- middleware/
|       |-- models/
|       |-- routes/
|       |-- utils/
|       |-- server.js
|   |-- uploads/
|   |-- .env.example
|   |-- package.json
|
|-- screenshots/
|-- CODEZERO_ACTIVITY.md
|-- .gitignore
|-- package.json
|-- README.md
```

## 6. Requirements

Before running the application, install:

- Node.js 18 or later.
- npm.
- MongoDB Community Server or a MongoDB Atlas database.
- Git (optional, for cloning the repository).

## 7. Setup and Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/VaishnaviA-11/CivicTrack-MERN.git
cd CivicTrack-MERN
```

### Step 2: Configure the Backend Environment

Navigate to the server directory:

```bash
cd server
```

Copy `.env.example` to `.env`.

On Windows Command Prompt:

```cmd
copy .env.example .env
```

On PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the following environment variables in `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173

ADMIN_NAME=Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Use your own secure values. Do not commit or share the `.env` file.

### Step 3: Install Backend Dependencies

From the `server` directory:

```bash
npm install
```

### Step 4: Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### Step 5: Install Frontend Dependencies

Open a second terminal and navigate to the client directory:

```bash
cd client
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## 8. Database Configuration

CivicTrack uses MongoDB to store application data.

The main collections are:

- **Users:** Stores citizen and administrator account information, including hashed passwords and user roles.
- **Complaints:** Stores complaint details, tracking IDs, locations, categories, descriptions, status and resolution notes.

The administrator account is created from the environment variables when the server starts, if it does not already exist.

Administrator credentials should be kept private.

## 9. Main API Endpoints

### Authentication APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a citizen |
| POST | `/api/auth/login` | Public | Authenticate a user |
| GET | `/api/auth/me` | Logged-in | Get current user details |

### Complaint APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/complaints` | Citizen | Submit a complaint |
| GET | `/api/complaints/my` | Citizen | View own complaints |
| GET | `/api/complaints/track/:trackingId` | Public | Track a complaint using its tracking ID |

### Administrator APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Admin | View dashboard statistics |
| GET | `/api/admin/complaints` | Admin | View and filter complaints |
| PATCH | `/api/admin/complaints/:id/status` | Admin | Update complaint status and resolution note |

## 10. Application Screenshots

### Homepage
![CivicTrack Homepage](screenshots/Homepage.png)

### Registration Page
![Registration Page](screenshots/Registration%20page.png)

### Login Page
![Login Page](screenshots/Login%20page.png)

### Citizen Dashboard
![Citizen Dashboard](screenshots/Citizen%20dashboard.png)

### Complaint Submission
![Complaint Submission](screenshots/Complaint%20submission.png)

### Public Complaint Tracking
![Public Tracking](screenshots/Public%20tracking.png)

### Administrator Dashboard
![Admin Dashboard](screenshots/Admin%20dashboard.png)

### Admin Complaint Management
![Admin Complaint Management](screenshots/Admin%20complaint%20management.png)

## 11. Demo Workflow

The main application workflow is:

1. Register a new citizen account.
2. Log in using the citizen credentials.
3. Submit a complaint with its category, location and description.
4. Optionally upload an image.
5. Receive a unique tracking ID.
6. View submitted complaints in the citizen dashboard.
7. Use the tracking ID to check complaint progress publicly.
8. Log in using administrator credentials.
9. View all submitted complaints in the admin dashboard.
10. Update the complaint status and add a resolution note.
11. Return to the citizen account and check the updated status.

## 12. AI Development Experience – Code0

The Code0 VS Code extension was used during development to assist with understanding the existing authentication implementation, reviewing possible security improvements and exploring code changes.

The development activities included:

### Activity 1: Authentication Code Review
Used Code0 to review the existing authentication implementation and understand the authentication-related files and their responsibilities.

### Activity 2: Authentication Improvement Planning
Requested an authentication improvement plan through Code0. Reviewed the proposed plan, which contained 11 tasks, and approved it for exploration.

### Activity 3: Dependency Management
Explored installing `express-rate-limit` and `express-validator` as part of the proposed authentication improvements.

### Activity 4: Handling AI Provider Limitations
The OpenRouter free usage limit was reached before the proposed improvement plan could be completed. The remaining tasks were not implemented.

### Activity 5: Code Restoration and Verification
Removed the newly installed dependencies, restored the original authentication implementation and performed JavaScript syntax checks on the relevant backend files.

### Outcome and Learning

Code0 helped explore AI-assisted code review, security improvement planning and dependency management.

The proposed authentication improvements were not fully implemented. The original authentication implementation was retained after restoration and syntax verification.

For additional details, refer to [CODEZERO_ACTIVITY.md](./CODEZERO_ACTIVITY.md).

## 13. Testing and Verification

The following major application workflows were tested:

- [x] Citizen registration and login.
- [x] Complaint submission.
- [x] Public complaint tracking using a tracking ID.
- [x] Admin dashboard complaint listing.
- [x] Admin complaint status updates.
- [x] Updated complaint status visible in the citizen dashboard.

Additional validation and security test cases:

- [ ] Reject duplicate email registration.
- [ ] Reject incorrect login credentials.
- [ ] Verify that citizens cannot access other citizens' complaints.
- [ ] Verify that citizens cannot access administrator APIs.
- [ ] Verify invalid complaint statuses are rejected.
- [ ] Verify oversized and unsupported image uploads are rejected.
- [ ] Verify dashboard counts after status updates.

The unchecked cases should be marked complete only after they have been tested.

## 14. Limitations and Future Improvements

- This is a demonstration prototype and is not connected to any municipal authority.
- Uploaded images are stored locally in `server/uploads`.
- Cloud-based image storage can be integrated for deployment.
- Automated backend and frontend tests can be added.
- The application can be deployed to cloud infrastructure.
- Email or notification integration can be added for complaint status updates.

## 15. Security Notes

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes enforce authentication and role-based authorization.
- Never upload environment files containing passwords, database credentials or JWT secrets.
- Keep administrator credentials private.

---

**Project:** CivicTrack – Public Issue Reporting and Tracking System

**Technology:** MERN Stack

**Repository:** https://github.com/VaishnaviA-11/CivicTrack-MERN

**Developer:** Allakonda Vaishnavi