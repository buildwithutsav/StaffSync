# StaffSync -- Modern Human Resource Management Solution

**Project Documentation**\
**Developer:** Utsav Maharishi\
**Project Type:** Individual Project\
**Technology Stack:** MongoDB, Express.js, React.js, Node.js (MERN)\
**Repository:**
[buildwithutsav/StaffSync](https://github.com/buildwithutsav/StaffSync)\
**Demo Video:** [Watch the StaffSync demo](https://youtu.be/1Y6VN_XrEIk)

------------------------------------------------------------------------

## Table of Contents

1.  [Introduction](#1-introduction)
2.  [Project Overview](#2-project-overview)
3.  [Architecture](#3-architecture)
4.  [Setup Instructions](#4-setup-instructions)
5.  [Folder Structure](#5-folder-structure)
6.  [Running the Application](#6-running-the-application)
7.  [API Documentation](#7-api-documentation)
8.  [Authentication and
    Authorization](#8-authentication-and-authorization)
9.  [User Interface](#9-user-interface)
10. [Testing](#10-testing)
11. [Screenshots and Demo](#11-screenshots-and-demo)
12. [Known Issues and Limitations](#12-known-issues-and-limitations)
13. [Future Enhancements](#13-future-enhancements)

------------------------------------------------------------------------

## 1. Introduction

### 1.1 Project Title

**StaffSync -- Modern Human Resource Management Solution**

### 1.2 Developer and Project Role

  -----------------------------------------------------------------------
  Name                    Role                    Contribution
  ----------------------- ----------------------- -----------------------
  Utsav Maharishi         Individual Developer    Requirement
                                                  implementation,
                                                  frontend development,
                                                  backend development,
                                                  database integration,
                                                  authentication, and
                                                  project verification

  -----------------------------------------------------------------------

This is an individual project. The application is developed using the
MERN stack.

## 2. Project Overview

### 2.1 Purpose

StaffSync is a web-based Human Resource Management System (HRMS)
designed to centralize and simplify routine HR activities. It provides
separate access levels for HR personnel, managers, and employees so that
workforce information and common HR workflows can be managed through one
application.

The system aims to improve operational visibility, reduce manual
coordination, and make employee-related processes easier to access.

### 2.2 Main Features

-   **Role-based workspaces:** Different navigation and permitted
    actions for HR, managers, and employees.
-   **Employee management:** HR can create, view, update, and delete
    employee records. Creating an employee also creates a linked
    employee login account.
-   **Leave management:** Employees can submit leave requests and view
    their requests. HR and managers can review requests and update their
    status.
-   **Attendance management:** Employees and managers can record
    attendance and view their own attendance history. HR can view
    attendance records and an attendance summary report.
-   **Announcements:** Authenticated users can view company
    announcements. HR can publish, edit, and delete announcements.
-   **Training management:** HR and managers can create training
    programs and assign employees. Authenticated users can register for
    available programs.
-   **Dashboard:** Displays a workspace overview, summary figures,
    modules, and recent activity, according to the available account
    permissions.

### 2.3 User Roles

  -----------------------------------------------------------------------
  Role                                Main capabilities
  ----------------------------------- -----------------------------------
  HR                                  Manage employee records; review and
                                      update leave requests; view
                                      attendance records and reports;
                                      publish announcements; create and
                                      assign training programs

  Manager                             View the employee directory; review
                                      and update leave requests; create
                                      and assign training programs; use
                                      the manager workspace

  Employee                            View personal workspace; apply for
                                      leave; mark attendance; view
                                      announcements; register for
                                      training
  -----------------------------------------------------------------------

Registration through the public registration endpoint creates an
**Employee** account by default. HR and Manager permissions are not
selected by a user during public registration.

## 3. Architecture

StaffSync follows a client-server architecture.

### 3.1 Frontend

The frontend is located in the `Client/` directory and uses:

-   **React** for component-based user interface development.
-   **Vite** for local development and production builds.
-   **React Router** for page navigation.
-   **Axios** for HTTP requests to the backend API.
-   **Lucide React** for interface icons.
-   **React Context** for shared authentication state.

The application entry point is `Client/src/main.jsx`. It mounts the
React application, enables browser routing, and wraps the application
with the authentication provider. Page routes are configured in
`Client/src/App.jsx`.

The Axios client is configured in `Client/src/services/api.js`. Its API
base URL is `http://localhost:5001/api`, and its request interceptor
attaches the stored JWT as a Bearer token when available.

### 3.2 Backend

The backend is located in `Server/` and uses:

-   **Node.js** as the JavaScript runtime.
-   **Express.js** to define the HTTP server and REST API routes.
-   **Mongoose** to model and access MongoDB data.
-   **jsonwebtoken** to issue and verify JSON Web Tokens.
-   **bcryptjs** to hash and compare passwords.
-   **dotenv** to load environment variables.
-   **cors** to configure cross-origin requests.

The backend entry point is `Server/server.js`. It configures middleware,
mounts the API route modules, connects to MongoDB, and starts the server
on the configured port (default `5001`).

### 3.3 Database

StaffSync uses MongoDB through Mongoose. The application has the
following six main Mongoose models:

  -----------------------------------------------------------------------
  Model                               Purpose and main fields
  ----------------------------------- -----------------------------------
  `User`                              Login identity and role. Includes
                                      name, unique email, hashed
                                      password, role (`HR`, `Employee`,
                                      or `Manager`), department, and
                                      timestamps.

  `Employee`                          Employee profile. Includes linked
                                      `User` reference, unique employee
                                      ID, first name, last name, full
                                      name, email, department,
                                      designation, joining date, salary,
                                      and creation date.

  `Leave`                             Leave request. Includes user
                                      reference, start date, end date,
                                      reason, status (`Pending`,
                                      `Approved`, or `Rejected`),
                                      approver reference, and creation
                                      date.

  `Attendance`                        Attendance record. Includes user
                                      reference, date, check-in time,
                                      check-out time, status (`Present`,
                                      `Absent`, or `Half Day`), and
                                      creation date. A unique compound
                                      index prevents more than one record
                                      for the same user and date.

  `Announcement`                      Company announcement. Includes
                                      title, message, creator reference,
                                      and creation date.

  `Training`                          Training program. Includes title,
                                      trainer, date, description,
                                      duration, participant references,
                                      and creation date.
  -----------------------------------------------------------------------

### 3.4 Main Request Flow

1.  A user interacts with a React page in the browser.
2.  The frontend sends an HTTP request through the Axios API client.
3.  The API route applies authentication and, where required, role
    authorization middleware.
4.  The controller performs the requested operation using the relevant
    Mongoose model.
5.  MongoDB stores or returns the data.
6.  The backend sends a JSON response and the frontend updates the
    displayed information.

## 4. Setup Instructions

### 4.1 Prerequisites

Install or make available:

-   Node.js and npm.
-   MongoDB, either a local MongoDB instance or a MongoDB Atlas
    database.
-   Git.
-   A modern web browser.

### 4.2 Clone the Repository

``` bash
git clone https://github.com/buildwithutsav/StaffSync.git
cd StaffSync
```

### 4.3 Install Backend Dependencies

``` bash
cd Server
npm install
```

### 4.4 Configure Backend Environment Variables

Create a file named `.env` inside the `Server/` directory. Add the
following variables with your own values:

``` env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

-   `PORT` selects the backend port. The application defaults to `5001`
    when this variable is not set.
-   `MONGO_URI` contains the MongoDB connection string.
-   `JWT_SECRET` is used to sign and verify authentication tokens.

**Security:** Do not commit the real `.env` file, database credentials,
JWT secret, passwords, or other private values to GitHub. Keep secrets
in your local environment and configure them securely in any deployment
environment.

### 4.5 Install Frontend Dependencies

Open a second terminal window:

``` bash
cd StaffSync/Client
npm install
```

The frontend API client currently points to `http://localhost:5001/api`.
If the backend is hosted at a different address, update the API base URL
in `Client/src/services/api.js` to match the backend deployment.

## 5. Folder Structure

The following is the main application structure. Dependency folders and
generated build output are omitted.

``` text
StaffSync/
├── Client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DashboardLayout.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Announcements.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Leaves.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Trainings.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── announcementController.js
│   │   ├── attendanceController.js
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── leaveController.js
│   │   └── trainingController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── Announcement.js
│   │   ├── Attendance.js
│   │   ├── Employee.js
│   │   ├── Leave.js
│   │   ├── Training.js
│   │   └── User.js
│   ├── routes/
│   │   ├── announcementRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── trainingRoutes.js
│   ├── .env                 # Local only; do not commit
│   ├── package.json
│   └── server.js
├── docs/
│   └── screenshots/
└── PROJECT_DOCUMENTATION.md
```

## 6. Running the Application

Start the backend and frontend in separate terminal windows.

### 6.1 Start the Backend

``` bash
cd StaffSync/Server
npm run dev
```

The backend uses port `5001` by default. The root health-check route is:

``` text
http://localhost:5001/
```

It returns the text `HRM Backend Running...` when the Express server is
running.

For a normal start without nodemon, use:

``` bash
npm start
```

### 6.2 Start the Frontend

``` bash
cd StaffSync/Client
npm run dev
```

Vite normally serves the development application at:

``` text
http://localhost:5173
```

Open that address in a browser after both the backend and database
connection are available.

### 6.3 Production Build

From the `Client/` directory:

``` bash
npm run build
```

This creates the production build in `Client/dist/`.

## 7. API Documentation

### 7.1 Base URL

``` text
http://localhost:5001/api
```

All protected endpoints require the following HTTP header:

``` http
Authorization: Bearer <JWT>
```

Requests with JSON bodies should use:

``` http
Content-Type: application/json
```

### 7.2 Authentication Endpoints

  Method   Endpoint           Access   Purpose
  -------- ------------------ -------- --------------------------------------
  POST     `/auth/register`   Public   Register a new Employee account
  POST     `/auth/login`      Public   Authenticate a user and return a JWT

**Register request example**

``` json
{
  "name": "Example Employee",
  "email": "employee@example.com",
  "password": "your-password",
  "department": "Engineering"
}
```

The role is assigned as `Employee` by the backend; the public
registration request does not grant HR or Manager privileges.

**Login request example**

``` json
{
  "email": "employee@example.com",
  "password": "your-password"
}
```

**Successful login response example**

``` json
{
  "success": true,
  "token": "<JWT>",
  "user": {
    "id": "<user-id>",
    "name": "Example Employee",
    "email": "employee@example.com",
    "role": "Employee"
  }
}
```

### 7.3 Employee Endpoints

  ------------------------------------------------------------------------
  Method            Endpoint           Access            Purpose
  ----------------- ------------------ ----------------- -----------------
  GET               `/employees`       Authenticated     Retrieve employee
                                                         directory

  GET               `/employees/:id`   Authenticated     Retrieve an
                                                         employee by
                                                         record ID

  POST              `/employees`       HR                Create an
                                                         employee profile
                                                         and linked login
                                                         account

  PUT               `/employees/:id`   HR                Update an
                                                         employee profile

  DELETE            `/employees/:id`   HR                Delete an
                                                         employee profile
  ------------------------------------------------------------------------

**Create employee request example**

``` json
{
  "employeeId": "EMP-001",
  "firstName": "Example",
  "lastName": "Employee",
  "name": "Example Employee",
  "email": "employee@example.com",
  "department": "Engineering",
  "designation": "Software Developer",
  "joiningDate": "2026-12-01",
  "salary": 30000
}
```

The create operation creates a linked Employee user account and returns
login details, including a generated temporary password. Treat this
response as sensitive and share temporary credentials securely; never
place real credentials in this documentation or in source control.

The update endpoint accepts employee profile fields such as
`employeeId`, `firstName`, `lastName`, `name`, `email`, `department`,
`designation`, `joiningDate`, and `salary`.

**Illustrative success response shape**

``` json
{
  "success": true,
  "message": "Employee created successfully",
  "employee": {},
  "loginDetails": {
    "email": "employee@example.com",
    "temporaryPassword": "<generated-temporary-password>"
  }
}
```

The exact employee object fields depend on the saved record.

### 7.4 Leave Endpoints

  ----------------------------------------------------------------------------
  Method            Endpoint               Access            Purpose
  ----------------- ---------------------- ----------------- -----------------
  POST              `/leaves`              Authenticated     Submit a leave
                                                             request

  GET               `/leaves/my-leaves`    Authenticated     Retrieve the
                                                             current user's
                                                             leave requests

  GET               `/leaves`              HR, Manager       Retrieve leave
                                                             requests for
                                                             review

  PUT               `/leaves/:id/status`   HR, Manager       Approve or reject
                                                             a leave request
  ----------------------------------------------------------------------------

**Apply for leave request example**

``` json
{
  "startDate": "2026-12-10",
  "endDate": "2026-12-12",
  "reason": "Personal work"
}
```

**Update leave status request example**

``` json
{
  "status": "Approved"
}
```

Allowed status values are `Pending`, `Approved`, and `Rejected`. A newly
submitted leave request has the default status `Pending`. When a manager
or HR user updates the status, the current user is recorded as the
approver.

**Illustrative success response**

``` json
{
  "success": true,
  "message": "Leave request submitted successfully",
  "leave": {
    "_id": "<leave-id>",
    "startDate": "2026-12-10",
    "endDate": "2026-12-12",
    "reason": "Personal work",
    "status": "Pending"
  }
}
```

### 7.5 Attendance Endpoints

  -----------------------------------------------------------------------------------
  Method            Endpoint                      Access            Purpose
  ----------------- ----------------------------- ----------------- -----------------
  POST              `/attendance`                 Authenticated     Record attendance

  GET               `/attendance/my-attendance`   Authenticated     Retrieve the
                                                                    current user's
                                                                    attendance
                                                                    history

  GET               `/attendance/report`          HR                Retrieve
                                                                    attendance counts
                                                                    grouped by status

  GET               `/attendance`                 HR                Retrieve
                                                                    attendance
                                                                    records
  -----------------------------------------------------------------------------------

**Mark attendance request example**

``` json
{
  "checkInTime": "09:00 AM",
  "status": "Present"
}
```

The backend sets the attendance date using the server's current date.
The attendance status values supported by the model are `Present`,
`Absent`, and `Half Day`.

**Illustrative report response**

``` json
{
  "success": true,
  "report": {
    "total": 10,
    "present": 8,
    "absent": 1,
    "halfDay": 1
  }
}
```

The values above are examples only, not live project data. The database
enforces one attendance record per user per date.

### 7.6 Announcement Endpoints

  Method   Endpoint               Access          Purpose
  -------- ---------------------- --------------- ------------------------
  GET      `/announcements`       Authenticated   View announcements
  POST     `/announcements`       HR              Create an announcement
  PUT      `/announcements/:id`   HR              Update an announcement
  DELETE   `/announcements/:id`   HR              Delete an announcement

**Create announcement request example**

``` json
{
  "title": "Company Update",
  "message": "Please review the latest company information."
}
```

The backend associates the announcement with the currently authenticated
user as its creator.

**Illustrative success response**

``` json
{
  "success": true,
  "message": "Announcement created successfully",
  "announcement": {
    "_id": "<announcement-id>",
    "title": "Company Update",
    "message": "Please review the latest company information."
  }
}
```

### 7.7 Training Endpoints

  ---------------------------------------------------------------------------------
  Method            Endpoint                    Access            Purpose
  ----------------- --------------------------- ----------------- -----------------
  GET               `/trainings`                Authenticated     View training
                                                                  programs

  POST              `/trainings`                HR, Manager       Create a training
                                                                  program

  POST              `/trainings/:id/register`   Authenticated     Register the
                                                                  current user for
                                                                  a program

  POST              `/trainings/:id/assign`     HR, Manager       Assign an
                                                                  employee to a
                                                                  program
  ---------------------------------------------------------------------------------

**Create training request example**

``` json
{
  "title": "Workplace Communication",
  "trainer": "Example Trainer",
  "date": "2026-12-15",
  "duration": "2 hours",
  "description": "A program focused on effective workplace communication."
}
```

**Assign employee request example**

``` json
{
  "employeeId": "<user-id>"
}
```

For the assignment endpoint, `employeeId` refers to the employee's
**User document ID**, not the separate employee profile's employee-code
field.

Registration adds the authenticated user to the training program's
participants if they are not already registered.

### 7.8 API Access Summary

  -----------------------------------------------------------------------------
  Module           Public         Authenticated   HR             Manager
                                  users                          
  ---------------- -------------- --------------- -------------- --------------
  Authentication   Register,      ---             ---            ---
                   Login                                         

  Employees        ---            List and view   Create,        List and view
                                  records         update, delete records

  Leaves           ---            Apply and view  View all and   View all and
                                  own requests    update status  update status

  Attendance       ---            Mark and view   View all and   Mark and view
                                  own records     view report    own records

  Announcements    ---            View            Create,        View
                                                  update, delete 

  Trainings        ---            View and        Create and     Create and
                                  register        assign         assign
  -----------------------------------------------------------------------------

### 7.9 API Error Handling

The API uses HTTP status codes to communicate request outcomes. The
implemented authentication middleware returns `401` for missing or
invalid authentication, and role middleware returns `403` when the
authenticated user does not have the required role. Controllers return
JSON error messages for validation and operation failures; several
controller catch blocks use `500` for unexpected errors.

The JSON examples in this document are illustrative request/response
formats for understanding the API. They are not copied from a live
production server response.

## 8. Authentication and Authorization

### 8.1 Registration and Password Storage

-   Public registration creates an account with the `Employee` role.
-   Passwords are hashed with `bcryptjs` before they are stored.
-   The User model uses a password pre-save hook and a bcrypt cost
    factor of 10 when the password is modified.

### 8.2 Login and JWT

-   A user signs in using an email address and password.
-   The backend compares the supplied password with the stored password
    hash.
-   On successful login, the backend issues a JSON Web Token containing
    the user ID.
-   The token expires after one day.
-   The login response includes the token and basic user information.

### 8.3 Protected API Requests

The frontend stores the authenticated user information and token in
browser `localStorage`. The Axios request interceptor reads the token
and adds it to protected requests using the
`Authorization: Bearer <token>` header.

The backend authentication middleware verifies the token using
`JWT_SECRET`, retrieves the associated user, and attaches the user to
the request before continuing.

### 8.4 Role Authorization

The role middleware restricts selected endpoints to specific roles. For
example, employee creation and announcement publishing are restricted to
HR, while leave decisions and training creation/assignment are available
to HR and Managers.

The frontend's protected route checks whether a user is authenticated.
Role-specific authorization for protected data operations is enforced by
the backend middleware.

## 9. User Interface

The following screenshots show the application interface for different
modules and roles. Images are stored in `docs/screenshots/` so they
render within this GitHub document.

### 9.1 Login Page

![StaffSync login page](docs/screenshots/01-login.png)

### 9.2 Employee Dashboard

![StaffSync employee
dashboard](docs/screenshots/02-employee-dashboard.png)

### 9.3 Leave Management

![StaffSync leave management](docs/screenshots/03-leave-management.png)

### 9.4 Attendance

![StaffSync attendance page](docs/screenshots/04-attendance.png)

### 9.5 Announcements -- Employee View

![StaffSync announcements employee
view](docs/screenshots/05-announcements-employee.png)

### 9.6 Training Management -- Manager View

![StaffSync training management manager
view](docs/screenshots/06-training-management-manager.png)

### 9.7 Announcement Creation -- HR View

![StaffSync announcement creation HR
view](docs/screenshots/07-announcement-creation-hr.png)

### 9.8 Employee Management -- HR View

![StaffSync employee management HR
view](docs/screenshots/08-employee-management-hr.png)

## 10. Testing

Testing and verification performed during project development included
the following checks.

  -----------------------------------------------------------------------------------------------------------------------------------------
  Check                   Command or method                                                                         Observed result
  ----------------------- ----------------------------------------------------------------------------------------- -----------------------
  Frontend production     `cd Client && npm run build`                                                              Passed. Vite
  build                                                                                                             transformed 2,287
                                                                                                                    modules and completed
                                                                                                                    the production build.

  Frontend lint           `cd Client && npm run lint`                                                               Not clean. ESLint
                                                                                                                    reported 7 errors and 3
                                                                                                                    warnings across six
                                                                                                                    frontend files.

  Backend JavaScript      `find . -path "./node_modules" -prune -o -name "*.js" -type f -exec node --check {} \;`   Passed. No syntax
  syntax                  from `Server/`                                                                            errors were printed.

  Git working tree        `git status`                                                                              Clean at the time of
                                                                                                                    verification; branch
                                                                                                                    `main` was up to date
                                                                                                                    with `origin/main`.
  -----------------------------------------------------------------------------------------------------------------------------------------

### 10.1 Frontend Lint Findings

The lint run reported:

-   A React Fast Refresh export warning/error in
    `Client/src/context/AuthContext.jsx`.
-   React hook state-update-in-effect findings in `Announcements.jsx`,
    `Attendance.jsx`, `Dashboard.jsx`, `Employees.jsx`, `Leaves.jsx`,
    and `Trainings.jsx`.
-   Missing effect dependencies in `Attendance.jsx`, `Dashboard.jsx`,
    and `Leaves.jsx`.

These findings are documented rather than represented as a successful
lint run. The frontend production build completed successfully despite
the lint findings.

### 10.2 Automated Test Suite

The backend `test` script is currently a placeholder that prints an
error message and exits with a non-zero status. Therefore, this project
documentation does not claim that a backend automated test suite has
passed.

## 11. Screenshots and Demo

-   **GitHub Repository:** <https://github.com/buildwithutsav/StaffSync>
-   **Project Demo Video:** <https://youtu.be/1Y6VN_XrEIk>

The demo video is published as an unlisted YouTube video. Anyone with
the link can view it, subject to the video's availability and YouTube
access.

## 12. Known Issues and Limitations

The following items are known from the current implementation and
verification:

1.  **Frontend lint findings:** The current ESLint run reports 7 errors
    and 3 warnings. The production build nevertheless completes
    successfully.
2.  **Employee deletion behavior:** Deleting an employee profile removes
    the Employee document, but the linked User login account is not
    deleted by the current employee deletion controller. This can leave
    an orphaned login account.
3.  **Attendance duplicate handling:** The database prevents duplicate
    attendance records for the same user and date. A duplicate-key error
    is currently handled by the controller's general error handling
    rather than a dedicated duplicate-record response.
4.  **Attendance checkout:** The attendance interface currently provides
    attendance marking, but a separate checkout action is not
    implemented in the current interface.
5.  **Training management scope:** Training creation, listing,
    registration, and employee assignment are implemented. Training edit
    and delete operations are not currently exposed by the implemented
    training routes.
6.  **Automated tests:** The backend test command is still a
    placeholder; a comprehensive automated test suite has not been
    established.

## 13. Future Enhancements

Potential improvements for future versions include:

-   Resolve the existing React ESLint findings and keep the lint command
    clean.
-   Add automated unit and integration tests for controllers,
    middleware, and frontend workflows.
-   Improve validation and provide more specific API error responses,
    including a dedicated response for duplicate attendance.
-   Update employee deletion to handle the linked User account safely,
    with appropriate confirmation and consistency checks.
-   Add attendance checkout functionality and improve attendance history
    and reporting.
-   Add training program edit and delete capabilities with suitable role
    restrictions.
-   Add employee profile management features and more detailed HR
    reports.
-   Improve deployment configuration so frontend and backend API URLs
    can be configured without editing source files.
-   Add audit logging for important HR actions such as employee updates,
    leave decisions, and announcement changes.

------------------------------------------------------------------------

## Project Information

  -------------------------------------------------------------------------------------------------------------
  Item                                Details
  ----------------------------------- -------------------------------------------------------------------------
  Project                             StaffSync -- Modern Human Resource Management Solution

  Developer                           Utsav Maharishi

  Project Type                        Individual

  Frontend                            React, Vite, React Router, Axios

  Backend                             Node.js, Express.js

  Database                            MongoDB with Mongoose

  Authentication                      JSON Web Token (JWT) and bcryptjs

  Repository                          [buildwithutsav/StaffSync](https://github.com/buildwithutsav/StaffSync)

  Demo                                [StaffSync Demo Video](https://youtu.be/1Y6VN_XrEIk)
  -------------------------------------------------------------------------------------------------------------
