# TaskFlow – Smart Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack. It provides a centralized workspace where users can create, organize, update, track, and manage their daily tasks through a modern and responsive dashboard.

The application includes task management operations, priority selection, due-date tracking, search and filtering, dashboard statistics, and a visual task completion progress indicator.

## Features

- Create tasks with titles and descriptions.
- Set task priorities: Low, Medium, and High.
- Assign due dates to tasks.
- Edit existing task details.
- Delete tasks.
- Mark tasks as completed or reopen completed tasks.
- Search tasks by title or description.
- Filter tasks by status and priority.
- View total, completed, and pending task statistics.
- Track overall task completion percentage through a dynamic progress bar.
- Display task status and priority indicators.
- Store task information persistently using MongoDB.
- Responsive dashboard interface.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB

### Development Tools
- Visual Studio Code
- Code0 VS Code Extension
- Git
- GitHub

## Project Architecture

```text
TaskFlow/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── TaskForm.jsx
│       │   └── TaskList.jsx
│       │
│       ├── pages/
│       │   └── Home.jsx
│       │
│       ├── services/
│       │   ├── api.js
│       │   └── taskService.js
│       │
│       ├── hooks/
│       ├── App.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── taskController.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── task-creation.png
│   └── task-management.png
│
├── .gitignore
└── README.md
```

## Application Screenshots

### 1. Dashboard Overview

Displays the dashboard statistics, including total tasks, completed tasks, pending tasks, and overall completion progress.

![TaskFlow Dashboard](screenshots/dashboard.png)

### 2. Task Creation and Filtering

Allows users to create tasks, set priorities and due dates, and search or filter existing tasks.

![Task Creation and Filtering](screenshots/task-creation.png)

### 3. Task Management

Displays task details, completion status, priority, due date, and available task actions.

![Task Management](screenshots/task-management.png)

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Configure and Start the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Make sure the MongoDB server is running locally.

Start the backend:

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5000`

### 3. Configure and Start the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

The frontend application will run at:

`http://localhost:5173`

## API Endpoints

**Base URL:** `http://localhost:5000/api/tasks`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update an existing task |
| DELETE | `/:id` | Delete a task |

### Sample Task Object

```json
{
  "title": "Complete MERN Assessment",
  "description": "Finish the TaskFlow application",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

## Validation and Error Handling

- Task titles are mandatory.
- Empty task titles are rejected.
- Priority values are restricted to Low, Medium, and High.
- Task status is restricted to Pending and Completed.
- Mongoose schema validation is enabled.
- API operations return appropriate HTTP status codes.
- The frontend displays error messages when task requests fail.
- MongoDB stores task information persistently.

## Testing and Verification

The following application workflows were tested during development:

- Creating new tasks.
- Retrieving and displaying saved tasks.
- Editing task details.
- Changing task completion status.
- Reopening completed tasks.
- Deleting tasks.
- Searching tasks by title and description.
- Filtering tasks by priority and status.
- Checking dashboard statistics.
- Verifying the completion progress indicator.
- Confirming that saved tasks remain available after refreshing the browser.

The backend API, frontend interface, and MongoDB integration were also verified during development.

## Code0 AI Development Assistance

The Code0 VS Code extension was used as an AI-assisted development tool during the development of TaskFlow.

The following activities were performed using Code0:

1. **Project Structure Analysis:** Used Code0 to inspect the project structure and understand the existing application organization.

2. **Backend Architecture Planning:** Used Code0 to prepare and review the proposed backend structure, including database configuration, models, controllers, and routes.

3. **Backend Code Review:** Used Code0 to review the backend implementation and identify areas for improvement, including error handling and API functionality.

4. **Frontend Code Review:** Used Code0 to review the React components, pages, API services, and styling. The review identified potential improvements related to frontend functionality, API configuration, validation, and code quality.

### Independent Verification

- Reviewed the suggestions provided by Code0.
- Updated the frontend API configuration to use an environment variable.
- Independently checked the application functionality.
- Verified API responses and MongoDB operations.
- Tested the main task management workflows.

Code0 was used as a development assistance tool. Its suggestions were reviewed and evaluated rather than accepted blindly.

## Known Limitations

- User authentication and authorization are not currently implemented.
- The application uses a locally hosted MongoDB database.
- The current implementation is designed for a single-user workspace.
- Cloud deployment is not included in the current version.

## Future Improvements

- User authentication and authorization.
- Cloud database integration.
- Task reminders and notifications.
- Collaborative task management.
- Deployment to a cloud hosting platform.

## Author

Developed as part of the **Frigga Cloud Labs – Software Developer Intern Technical Assessment**.

**Project:** TaskFlow – Smart Task Management System

**Technology:** MERN Stack
