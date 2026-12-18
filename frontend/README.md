# Task Manager Application
## Project Description

The Task Manager Application is a full-stack web application developed using React, Node.js, Express.js, and MongoDB. It helps users organize their daily tasks by creating, updating, completing, and deleting tasks.
The application includes user registration and login features. Each user can access and manage their own tasks through a protected dashboard.

## Technologies Used
### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS
### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

## Main Features

- User registration and login.
- Secure authentication using JWT.
- Protected dashboard for logged-in users.
- Create new tasks.
- View all personal tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Display total, pending, and completed task counts.
- Add task descriptions and due dates.

## Project Structure

```text
Week 8 Assignment/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd "Week 8 Assignment"
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/week8_task_manager
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Replace `your_secret_key` with a private secret value. Do not upload the actual `.env` file to GitHub.

### 5. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Database

The application uses MongoDB to store user accounts and task information. Mongoose manages the database models and connections.

## Conclusion

The Task Manager Application provides a simple way to manage personal tasks. It combines a React frontend with a Node.js and Express backend and a MongoDB database. The application demonstrates user authentication, protected routes, database operations, and full CRUD functionality.