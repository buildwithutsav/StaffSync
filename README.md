# StaffSync – HR Management System

StaffSync is a full-stack Human Resource Management (HRM) application built using the MERN stack. It provides a centralized platform for managing employee information, leave requests, attendance, announcements, and employee training programs.

## Features

- **Authentication:** User registration and login with JWT authentication and password hashing.
- **Dashboard:** Centralized overview of HR activities and information.
- **Employee Management:** View and manage employee records.
- **Leave Management:** Submit leave requests and track their status.
- **Attendance Management:** Record and view employee attendance.
- **Announcements:** Publish and view workplace announcements.
- **Training Management:** Explore training programs and register for sessions.
- **Responsive Interface:** Modern Midnight Blue design for desktop and mobile screens.

## Technology Stack

### Frontend
- React 19
- Vite
- React Router
- Axios
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- CORS

## Project Structure

```text
StaffSync/
│
├── Client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── Server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
git clone YOUR_REPOSITORY_URL
cd StaffSync
cd ~/Desktop/StaffSync

cat >> .gitignore <<'EOF'
node_modules/
dist/
.env
.env.*
!.env.example
.DS_Store
*.log
