# React User Authentication & Task Management App

A React-based web application that allows users to register, log in, manage their profiles, and organize their personal tasks. The application uses React Context API for user state management and JSON Server as a mock REST API for storing user and task data.

## Features

### User Authentication
- User Registration with name, email, and password.
- Form validation for registration.
- Email format validation.
- Password confirmation validation.
- Duplicate email checking.
- User Login with email and password.
- Logout functionality.

### User Profile
- Display registered user's name and email.
- Fetch user details from JSON Server.
- Personalized profile page.

### Task Management
- Add new tasks.
- View personal tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Display total number of tasks.
- Maintain task associations with individual users.

## Technologies Used

**Frontend**
- React.js
- JavaScript (ES6+)
- HTML5
- Tailwind CSS
- React Router DOM
- Context API

**Backend / Mock API**
- Node.js
- JSON Server
- REST API

**Development Tools**
- Vite
- VS Code
- Git & GitHub
- npm

## Project Structure

```text
React_Mock_project/
│
├── db/
│   └── db.json
│
├── public/
│
├── src/
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   └── Profile.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Srivani7898/React_Mock_project.git
```

### 2. Navigate to the Project Folder

```bash
cd React_Mock_project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

Open a terminal and run:

```bash
npm run server
```

The mock API will run at:

```text
http://localhost:3001
```

### 5. Start the React Application

Open another terminal and run:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## API Endpoints

The application uses JSON Server to perform CRUD operations.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Fetch users |
| POST | `/users` | Register a new user |
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Add a new task |
| PATCH | `/users/:id` | Update user's task references |
| PATCH | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

## Application Routes

| Route | Description |
|---|---|
| `/register` | User registration page |
| `/login` | User login page |
| `/profile` | User profile and task management page |

## Learning Outcomes

Through this project, I practiced:

- Building reusable React components.
- Managing state using React Hooks (`useState`, `useEffect` and `useContext`).
- Implementing client-side form validation.
- Handling form submissions.
- Managing navigation using React Router DOM.
- Sharing application state using Context API.
- Fetching and updating data using Fetch API.
- Performing CRUD operations using REST APIs.
- Integrating React with JSON Server.




---

⭐ If you find this project useful, feel free to explore the repository and provide feedback.
