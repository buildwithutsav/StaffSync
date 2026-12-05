# StaffSync – Project Architecture

**Project Title:** StaffSync – Modern Human Resource Management Solution  
**Developer:** Utsav Maharishi  
**Project Type:** Individual Project  
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

---

## 1. Technical Architecture

StaffSync follows a client-server architecture based on the MERN Stack. The application separates the frontend interface, backend business logic, and database operations.

### 1.1 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Builds the user interface |
| Frontend Tool | Vite | Development server and production build |
| Routing | React Router | Handles frontend navigation |
| API Communication | Axios | Sends HTTP requests to the backend |
| Backend | Node.js | JavaScript runtime |
| Backend Framework | Express.js | Handles REST API requests |
| Database | MongoDB | Stores application data |
| ODM | Mongoose | Database schemas and interactions |
| Authentication | JSON Web Token (JWT) | Authenticates users |
| Password Security | bcryptjs | Hashes user passwords |

### 1.2 Architecture Diagram

The following diagram represents the interaction between users, the React frontend, Express backend, authentication middleware, controllers, Mongoose models, and MongoDB.

```mermaid
flowchart TB
    HR[HR]
    EMP[Employee]
    MGR[Manager]

    subgraph CLIENT["Frontend - React + Vite"]
        UI[React Application]
        PAGES[Application Pages]
        CONTEXT[Authentication Context]
        AXIOS[Axios API Client]

        UI --> PAGES
        UI --> CONTEXT
        PAGES --> AXIOS
    end

    subgraph SERVER["Backend - Node.js + Express"]
        ROUTES[REST API Routes]
        AUTH[JWT Authentication Middleware]
        ROLE[Role Authorization Middleware]
        CTRL[Controllers]
        MODEL[Mongoose Models]

        ROUTES --> AUTH
        AUTH --> ROLE
        ROLE --> CTRL
        CTRL --> MODEL
    end

    subgraph DB["MongoDB Database"]
        USERS[(Users)]
        EMPLOYEES[(Employees)]
        LEAVES[(Leaves)]
        ATTENDANCE[(Attendance)]
        ANNOUNCEMENTS[(Announcements)]
        TRAININGS[(Trainings)]
    end

    HR --> UI
    EMP --> UI
    MGR --> UI

    AXIOS <-->|HTTP / JSON| ROUTES

    MODEL --> USERS
    MODEL --> EMPLOYEES
    MODEL --> LEAVES
    MODEL --> ATTENDANCE
    MODEL --> ANNOUNCEMENTS
    MODEL --> TRAININGS
```

### 1.3 Application Components

**Frontend (Client)**

The frontend is located in the `Client/` directory. It provides the interface for HR personnel, managers, and employees.

Important components include:
- `App.jsx` – Defines application routes.
- `main.jsx` – Initializes the React application.
- `AuthContext.jsx` – Manages authentication state.
- `ProtectedRoute.jsx` – Protects authenticated application routes.
- `services/api.js` – Configures Axios communication with the backend.
- `pages/` – Contains application pages such as Dashboard, Employees, Leaves, Attendance, Announcements, and Trainings.

**Backend (Server)**

The backend is located in the `Server/` directory. It processes requests, performs authentication and authorization, executes business logic, and communicates with MongoDB.

Important components include:
- `server.js` – Initializes the Express server.
- `routes/` – Defines REST API endpoints.
- `controllers/` – Handles application operations.
- `models/` – Defines MongoDB schemas using Mongoose.
- `middleware/` – Handles JWT authentication and role authorization.
- `config/db.js` – Manages the MongoDB connection.

**Database**

MongoDB stores user accounts, employee information, leave requests, attendance records, announcements, and training programs.

---

## 2. ER Diagram (Entity Relationship Diagram)

StaffSync uses six primary database models: User, Employee, Leave, Attendance, Announcement, and Training.

The following ER diagram represents their references and relationships.

```mermaid
erDiagram
    USER ||--o| EMPLOYEE : "has profile"
    USER ||--o{ LEAVE : "submits"
    USER ||--o{ LEAVE : "approves"
    USER ||--o{ ATTENDANCE : "has records"
    USER ||--o{ ANNOUNCEMENT : "creates"
    USER }o--o{ TRAINING : "participates in"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role
        string department
    }

    EMPLOYEE {
        ObjectId _id PK
        ObjectId user FK
        string employeeId UK
        string firstName
        string lastName
        string name
        string email
        string department
        string designation
        date joiningDate
        number salary
    }

    LEAVE {
        ObjectId _id PK
        ObjectId user FK
        date startDate
        date endDate
        string reason
        string status
        ObjectId approvedBy FK
    }

    ATTENDANCE {
        ObjectId _id PK
        ObjectId user FK
        date date
        string checkInTime
        string checkOutTime
        string status
    }

    ANNOUNCEMENT {
        ObjectId _id PK
        string title
        string message
        ObjectId createdBy FK
    }

    TRAINING {
        ObjectId _id PK
        string title
        string trainer
        date date
        string description
        string duration
        ObjectId participants FK
    }
```

### 2.1 Entity Descriptions

| Entity | Description |
|---|---|
| User | Stores login credentials, identity, and user role. |
| Employee | Stores employee profile and employment information. |
| Leave | Stores leave applications, dates, reasons, and approval status. |
| Attendance | Stores employee attendance and check-in/check-out information. |
| Announcement | Stores company announcements created by authorized users. |
| Training | Stores training program details and participant references. |

### 2.2 Relationships

- A User account can be associated with an Employee profile.
- A User can submit multiple Leave requests.
- A User can approve multiple Leave requests.
- A User can have multiple Attendance records.
- A User can create multiple Announcements.
- Multiple Users can participate in Training programs, and a Training program can have multiple participants.

---

## 3. Features

StaffSync provides centralized HR management through the following modules.

### 3.1 Authentication and Authorization
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- Role-based backend authorization.

### 3.2 Employee Management
- View employee records.
- Add new employees.
- Update employee information.
- Delete employee records.
- Search and filter employee information.

### 3.3 Leave Management
- Employees can submit leave requests.
- Employees can view their leave history.
- HR personnel and managers can view leave requests.
- Authorized users can approve or reject leave applications.
- Leave status tracking.

### 3.4 Attendance Management
- Employees can mark attendance.
- Employees can view their attendance records.
- HR can view attendance records.
- Attendance status includes Present, Absent, and Half Day.

### 3.5 Announcement Management
- HR can create announcements.
- HR can update and delete announcements.
- Authenticated users can view company announcements.

### 3.6 Training Management
- HR and managers can create training programs.
- HR and managers can assign employees to training programs.
- Employees can view available training programs.
- Employees can register for training programs.

### 3.7 Dashboard
- Displays relevant HR information.
- Shows employee statistics.
- Displays pending leave information.
- Provides attendance and training summaries.
- Shows recent activity.

---

## 4. Roles and Responsibilities

StaffSync implements three user roles with different permissions.

### 4.1 HR

HR personnel have administrative access to major HR operations.

Responsibilities:
- Manage employee records.
- Add, update, and delete employees.
- View attendance records and reports.
- Manage leave requests.
- Create, update, and delete announcements.
- Create and assign training programs.
- Access the HR dashboard.

### 4.2 Manager

Managers have access to team-related management operations.

Responsibilities:
- View employee directory information.
- View and manage leave requests.
- Approve or reject leave applications.
- Create training programs.
- Assign employees to training programs.
- Access training management functionality.

### 4.3 Employee

Employees use the system to manage their personal HR activities.

Responsibilities:
- Register and log in.
- View their dashboard.
- View available company announcements.
- Apply for leave.
- Track leave request status.
- Mark attendance.
- View personal attendance records.
- View and register for training programs.

### 4.4 Role Comparison

| Feature | HR | Manager | Employee |
|---|---|---|---|
| Dashboard | Yes | Limited | Yes |
| Employee Management | Full management | Directory access | No |
| Leave Management | Manage | Manage | Apply and view own |
| Attendance | View all | Not provided as a separate management permission | Mark and view own |
| Announcements | Create, edit, delete | View | View |
| Training | Create and assign | Create and assign | View and register |

---

## 5. User Flow

The following diagram illustrates the typical user journey through StaffSync.

### 5.1 Authentication Flow

```mermaid
flowchart TD
    START([Start])
    LOGIN[Open StaffSync]
    AUTH{Already registered?}
    REGISTER[Register Account]
    SIGNIN[Enter Login Credentials]
    VALIDATE{Credentials Valid?}
    TOKEN[Generate JWT Token]
    ROLE{Identify User Role}
    DASH[Open Role-Based Dashboard]
    ERROR[Display Error Message]

    START --> LOGIN
    LOGIN --> AUTH
    AUTH -->|No| REGISTER
    REGISTER --> SIGNIN
    AUTH -->|Yes| SIGNIN
    SIGNIN --> VALIDATE
    VALIDATE -->|No| ERROR
    ERROR --> SIGNIN
    VALIDATE -->|Yes| TOKEN
    TOKEN --> ROLE
    ROLE --> DASH
```

### 5.2 Main Application Request Flow

1. The user logs in to StaffSync.
2. The backend validates the credentials.
3. A JWT token is generated after successful authentication.
4. The frontend stores the authentication information.
5. The user accesses the application according to their role.
6. The frontend sends API requests through Axios.
7. Backend authentication middleware verifies the JWT.
8. Role middleware checks permissions where required.
9. Controllers execute the requested operations using Mongoose models.
10. MongoDB stores or retrieves the requested information.
11. The backend returns a JSON response.
12. The frontend updates the displayed information.

### 5.3 Role-Based User Journey

**HR Journey:** Login → HR Dashboard → Employee Management / Leave Management / Attendance / Announcements / Training Management.

**Manager Journey:** Login → Manager Access → Leave Management / Training Management.

**Employee Journey:** Login → Employee Dashboard → Leave Application / Attendance / Announcements / Training Programs.

---

## 6. MVC Pattern (Model-View-Controller)

StaffSync uses a separation of responsibilities across its frontend and backend. Its backend follows a Model-Controller structure with Express routes, while React provides the View layer.

### 6.1 Model

The Model layer manages application data and database interactions through Mongoose.

Location: `Server/models/`

Models include:
- `User.js`
- `Employee.js`
- `Leave.js`
- `Attendance.js`
- `Announcement.js`
- `Training.js`

Responsibilities:
- Define database schemas.
- Specify fields and data types.
- Define references between collections.
- Apply schema validations and indexes.
- Interact with MongoDB through Mongoose.

### 6.2 View

The View layer is implemented using React.js.

Location: `Client/src/`

Responsibilities:
- Display application pages and components.
- Collect user input.
- Display database information received through APIs.
- Provide role-specific navigation and interfaces.
- Update the interface based on application state.

Important frontend pages include:
- `Login.jsx`
- `Register.jsx`
- `Dashboard.jsx`
- `Employees.jsx`
- `Leaves.jsx`
- `Attendance.jsx`
- `Announcements.jsx`
- `Trainings.jsx`

### 6.3 Controller

The Controller layer handles incoming application requests and coordinates business operations.

Location: `Server/controllers/`

Controllers include:
- `authController.js`
- `employeeController.js`
- `leaveController.js`
- `attendanceController.js`
- `announcementController.js`
- `trainingController.js`

Responsibilities:
- Process incoming requests.
- Validate request information.
- Execute application logic.
- Interact with Mongoose models.
- Return appropriate JSON responses.

### 6.4 Routes and Middleware

Express routes connect incoming API requests to their corresponding controllers.

Location:
- `Server/routes/`
- `Server/middleware/`

Middleware provides:
- JWT authentication.
- Role-based authorization.
- Access control for protected API operations.

### 6.5 MVC Request Flow

```mermaid
flowchart TD
    USER[User]
    VIEW[React View]
    API[Axios API Request]
    ROUTE[Express Route]
    AUTH[Authentication and Role Middleware]
    CONTROLLER[Controller]
    MODEL[Mongoose Model]
    DB[(MongoDB)]
    RESPONSE[JSON Response]
    UPDATE[Updated React View]

    USER --> VIEW
    VIEW --> API
    API --> ROUTE
    ROUTE --> AUTH
    AUTH --> CONTROLLER
    CONTROLLER --> MODEL
    MODEL <--> DB
    DB --> MODEL
    MODEL --> CONTROLLER
    CONTROLLER --> RESPONSE
    RESPONSE --> UPDATE
```

### 6.6 Benefits of MVC Architecture

- Separation of application responsibilities.
- Easier code organization and maintenance.
- Reusable frontend and backend components.
- Centralized database operations.
- Improved scalability.
- Easier debugging and future development.

---

## Conclusion

StaffSync provides a centralized Human Resource Management solution using the MERN Stack. Its architecture separates the frontend, backend, and database layers while implementing JWT authentication and role-based authorization.

The application supports HR personnel, managers, and employees through dedicated functionality for employee management, leave management, attendance tracking, announcements, and training programs.

The modular architecture makes the application easier to maintain, extend, and enhance with additional HR features in the future.