📌 PrimeTrade Assignment – Task Management System
🚀 Overview

A full-stack role-based task management system built with MERN stack (MongoDB, Express, React, Node.js).
It supports JWT authentication, role-based access control (User & Admin), and CRUD operations for tasks with a clean, responsive frontend.

This project demonstrates backend architecture design, secure authentication, and frontend-backend integration.

✨ Features
🔐 Authentication
User Registration & Login
Password hashing (bcrypt)
JWT-based authentication
Persistent login sessions

👥 Role-Based Access Control (RBAC)
User
Create tasks
View own tasks
Update/delete own tasks
Admin
View all users’ tasks
Access admin dashboard
View system-level analytics

📝 Task Management
Create tasks
Update task status (Pending / In Progress / Completed)
Delete tasks
Filter tasks by status

📊 Dashboard
Task statistics (Total / Pending / Completed / In Progress)
User dashboard
Admin analytics dashboard

🎨 Frontend
React.js SPA
Responsive UI
Component-based architecture
Clean dashboard layout with role-based views

🧱 Tech Stack
Frontend
React.js
Axios
React Router DOM
Inline CSS / basic UI styling
Backend
Node.js
Express.js
MongoDB + Mongoose
JWT Authentication
bcrypt.js

⚙️ Setup Instructions
1️⃣ Clone Repository
git clone <repo-url>
cd prime-trade-assignment
2️⃣ Backend Setup
cd backend
npm install
npm run dev

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

🔐 API Endpoints
Auth
POST /api/v1/auth/register
POST /api/v1/auth/login
Tasks
GET /api/v1/tasks
POST /api/v1/tasks
PUT /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
Admin
GET /api/v1/admin/dashboard

🧠 Key Learnings
Implemented JWT-based authentication flow
Built role-based authorization middleware
Designed scalable REST API structure
Integrated React frontend with protected routes
Handled real-world API error states and loading states

🚀 Future Improvements
Add Redis caching for performance optimization
Implement WebSocket for real-time task updates
Add Docker support for containerization
Improve UI with Tailwind + design system
Add pagination & filtering for large datasets

👨‍💻 Author
Preeti Pavan Gorwade
Full Stack Developer (MERN + React + Node.js)